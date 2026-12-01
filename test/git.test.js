import test from "node:test";
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fixtures as lessons, resolve } from "../docs/src/model.js";

for (const lesson of lessons) {
  test(lesson.en + " matches Git", (t) => {
    const dir = mkdtempSync(join(tmpdir(), "reflab-"));
    t.after(() => rmSync(dir, { recursive: true, force: true }));
    const run = (args) =>
      spawnSync(
        "git",
        [
          "-c",
          "user.name=RefLab",
          "-c",
          "user.email=lab@example.invalid",
          ...args,
        ],
        {
          cwd: dir,
          encoding: "utf8",
          input: "",
          env: {
            ...process.env,
            GIT_CONFIG_GLOBAL: "/dev/null",
            GIT_CONFIG_NOSYSTEM: "1",
            LC_ALL: "C",
          },
        },
      );
    function git(...args) {
      const result = run(args);
      assert.equal(result.status, 0, result.stderr);
      return result.stdout.trim();
    }
    git("init", "-b", "main");
    const tree = git("mktree");
    const ids = [];
    for (const parents of lesson.commits) {
      ids.push(
        git(
          "commit-tree",
          tree,
          ...parents.flatMap((p) => ["-p", ids[p]]),
          "-m",
          "C" + ids.length,
        ),
      );
    }
    for (const [name, id] of Object.entries(lesson.refs))
      git("update-ref", "refs/heads/" + name, ids[id]);
    git("switch", lesson.head);
    const model = resolve(lesson);
    const result = run(lesson.command.split(" ").slice(1));
    if (model.rejected) {
      assert.notEqual(result.status, 0);
      assert.match(result.stderr, /fast-forward/i);
    } else assert.equal(result.status, 0, result.stderr);
    if (model.commits.length > ids.length) ids.push(git("rev-parse", "HEAD"));
    for (const [i, ps] of model.commits.entries()) {
      assert.equal(
        git("show", "-s", "--format=%P", ids[i]),
        ps.map((p) => ids[p]).join(" "),
      );
    }
    assert.equal(
      git("for-each-ref", "--format=%(refname:short)", "refs/heads"),
      Object.keys(model.refs).sort().join("\n"),
    );
    for (const [name, id] of Object.entries(model.refs))
      assert.equal(git("rev-parse", name), ids[id]);
    const symbolic = run(["symbolic-ref", "--quiet", "--short", "HEAD"]);
    if (typeof model.head === "string") {
      assert.equal(symbolic.status, 0);
      assert.equal(symbolic.stdout.trim(), model.head);
    } else {
      assert.equal(symbolic.status, 1);
      assert.equal(git("rev-parse", "HEAD"), ids[model.head]);
    }
  });
}
