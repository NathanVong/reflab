// Each exercise starts with a fresh copy of its fixture. Parents are oldest-edge first.
export const fixtures = [
  {
    title: "建立分支",
    en: "Create a branch",
    tag: "BRANCH",
    scenario: "你想開發搜尋功能，先在目前的提交建立一個分支。",
    command: "git branch search",
    commits: [[], [0], [1]],
    refs: { main: 2 },
    head: "main",
    options: [
      "新增 search，HEAD 留在 main",
      "新增 search，HEAD 切到 search",
      "新增一筆提交",
    ],
    answer: 0,
    why: "git branch 建立指向目前提交的名稱。HEAD 仍指向 main，直到你切換分支。",
  },
  {
    title: "切換工作分支",
    en: "Switch branches",
    tag: "SWITCH",
    scenario: "隊友在 docs 上補了一版文件。你要切過去接手。",
    command: "git switch docs",
    commits: [[], [0], [1], [1]],
    refs: { main: 2, docs: 3 },
    head: "main",
    options: [
      "main 移到 docs 的位置",
      "docs 合併到 main",
      "HEAD 切到 docs，兩個分支的位置不變",
    ],
    answer: 2,
    why: "git switch 改變目前分支。兩個分支各自記住的提交都保留原位。",
  },
  {
    title: "快轉合併",
    en: "Fast-forward merge",
    tag: "MERGE",
    scenario: "修正已經完成。main 仍指向修正分支的祖先，你準備把修正納入主線。",
    command: "git merge --ff-only fix",
    commits: [[], [0], [1], [1]],
    refs: { main: 1, review: 2, fix: 3 },
    head: "main",
    options: [
      "建立一筆雙親合併提交",
      "main 前進到 fix，提交數不變",
      "fix 回到 main 的位置",
    ],
    answer: 1,
    why: "main 到 fix 之間有一條向前的路徑。Git 可以直接移動 main，沿用既有的提交。",
  },
  {
    title: "辨認分岔",
    en: "Spot a divergence",
    tag: "MERGE",
    scenario: "同一個 fix、同一條指令。這次 main 指向 C2，還能快轉嗎？",
    command: "git merge --ff-only fix",
    commits: [[], [0], [1], [1]],
    refs: { main: 2, review: 2, fix: 3 },
    head: "main",
    options: [
      "自動建立合併提交",
      "main 前進到 fix",
      "Git 拒絕合併，分支位置不變",
    ],
    answer: 2,
    why: "main 的最新提交不在 fix 的祖先鏈上。使用 --ff-only 時，Git 會中止這次合併。",
  },
  {
    title: "保留合併節點",
    en: "Keep a merge commit",
    tag: "MERGE",
    scenario: "你想在歷史圖上保留 feature 併入主線的時間點，即使可以快轉。",
    command: "git merge --no-ff feature",
    commits: [[], [0], [1]],
    refs: { main: 1, feature: 2 },
    head: "main",
    options: [
      "main 指向一筆新的雙親提交",
      "feature 指向一筆新的雙親提交",
      "兩個分支都移到同一筆既有提交",
    ],
    answer: 0,
    why: "新提交的第一個父提交是原本的 main，第二個是 feature。Git 把目前分支 main 指向新提交。",
  },
  {
    title: "查看舊版本",
    en: "Detach HEAD",
    tag: "HEAD",
    scenario: "你想暫時查看上一版，同時保留 main 的位置。",
    command: "git switch --detach HEAD~1",
    commits: [[], [0], [1]],
    refs: { main: 2 },
    head: "main",
    options: ["main 後退一筆", "HEAD 直接指向上一筆提交", "刪除最新提交"],
    answer: 1,
    why: "在 detached HEAD 狀態，HEAD 直接記錄提交。main 仍指向原來的最新版本。",
  },
];

export function resolve(lesson) {
  const { commits, refs, head } = structuredClone(lesson);
  const state = { commits, refs, head, rejected: false };
  const [, verb, ...args] = lesson.command.split(" ");
  const tip = refs[head];
  if (verb === "branch") refs[args[0]] = tip;
  else if (verb === "switch")
    state.head = args[0] === "--detach" ? commits[tip][0] : args[0];
  else if (verb === "merge") {
    const target = refs[args[1]];
    if (args[0] === "--ff-only") {
      const ancestors = new Set([target]);
      for (const id of ancestors)
        for (const parent of commits[id]) ancestors.add(parent);
      if (ancestors.has(tip)) refs[head] = target;
      else state.rejected = true;
    } else if (args[0] === "--no-ff") {
      refs[head] = commits.length;
      commits.push([tip, target]);
    }
  }
  return state;
}
