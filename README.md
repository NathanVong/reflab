# RefLab · Git 分支練習場

Predict where HEAD will land. Six short Git exercises in English and Traditional Chinese, with interactive before-and-after commit graphs.

**[Download the offline workbook](https://github.com/NathanVong/project/raw/refs/heads/main/RefLab.html)** · 下載後用瀏覽器開啟，無須安裝。Open the downloaded HTML file in a browser to start.

**Try the paired challenge.** Open “Fast-forward merge” and “Spot a divergence.” Both cards run `git merge --ff-only fix` on the same graph. Only the starting position of main changes. Can you explain why one merge succeeds and the other stops?

![RefLab's divergence exercise with a commit graph and three predictions](media/workbook.png)

## Run locally

From the repository root, with Python 3 installed:

```sh
python3 -m http.server 3000 --directory docs
```

Open `http://localhost:3000/?lang=en&lab=3` for the fast-forward challenge or `http://localhost:3000/?lang=zh-Hant&lab=4` for its companion in Traditional Chinese. Choose a prediction, compare **Before** and **After**, then use **Share exercise** to copy the current card’s URL. Share links from a hosted instance for use on other devices. Progress is saved in the current browser.

## What you can practise

| Card | Command | What to watch |
| --- | --- | --- |
| 1 | `git branch search` | Creating a name at an existing commit |
| 2 | `git switch docs` | Switching the symbolic target of HEAD |
| 3–4 | `git merge --ff-only fix` | Fast-forward and divergence with one changed ref |
| 5 | `git merge --no-ff feature` | Parent order in a merge commit |
| 6 | `git switch --detach HEAD~1` | Detached HEAD and the branch left behind |

## How the exercises are verified

Run `npm test` with Node.js 22+ and Git 2.28+. No package installation is required. Each test creates a temporary repository with the card’s commit graph, executes the displayed command, and compares the refs, HEAD and ordered parents with the browser model. The divergence case also checks Git’s refusal. The same suite runs in GitHub Actions.

The browser uses a small model for the six curated scenarios. To contribute a card, edit the fixtures in `docs/src/model.js`, add its English text in `docs/src/english.js`, and run the Git checks. Review the question, options and diagram in both languages. Regenerate the offline edition with `node scripts/offline.mjs`.

## Host on GitHub Pages

In **Settings → Pages → Build and deployment**, select **Deploy from a branch**, **main**, and **/docs**, then save. The static files use relative paths so the exercises work under a repository subdirectory.

## 繁體中文

先讀提交圖，預測指令會移動哪個分支，再切換執行前後的圖驗證。第 3、4 題使用相同的歷史圖和指令，只改變 main 的起點，適合配對教學。首頁可切換語言，每題有獨立連結。依上方指令即可在本機試玩。
