# RefLab

[Play in English](https://nathanvong.github.io/project/?lang=en&lab=1) · [繁體中文試玩](https://nathanvong.github.io/project/?lang=zh-Hant&lab=1)

[English guide](#english) · [繁體中文說明](#繁體中文)

## English

Where will HEAD point after the next Git command? Make a prediction, run the exercise and compare the two commit graphs. RefLab has six exercises in English and Traditional Chinese. Each one takes a single command.

### Try the workbook

[Open the offline workbook file](./RefLab.html), select **Download raw file**, then open the downloaded HTML in your browser. To start in English, choose **English** in the header. Your progress is stored in the current browser when local storage is available.

For a paired challenge, try exercises **3 and 4** back to back. Both use the same history and run `git merge --ff-only fix`. Only the starting position of `main` changes. Can you predict which merge Git will refuse?

![Exercise 4 with a diverged commit graph and three possible outcomes](media/workbook.png)

| Exercise | Command | Question |
| --- | --- | --- |
| 1 | `git branch search` | Does creating a branch move HEAD? |
| 2 | `git switch docs` | Which pointer changes when you switch branches? |
| 3–4 | `git merge --ff-only fix` | When can Git fast-forward? |
| 5 | `git merge --no-ff feature` | Which commits become the merge commit’s parents? |
| 6 | `git switch --detach HEAD~1` | Where does main stay when HEAD detaches? |

### Run locally or teach from a hosted copy

From the repository root, start the static site with Python 3:

```sh
python3 -m http.server 3000 --directory docs
```

Open `http://localhost:3000/?lang=en&lab=3`. Submit a prediction, then toggle **Before** and **After**. In a hosted copy, **Share exercise** copies a link to that exercise in the selected language. A localhost link works on the device running the server.

The hosted release is served from the root of the `gh-pages` branch. To publish future edits directly from `docs/`, choose **Settings → Pages → Deploy from a branch**, select **main** and **/docs**, and save. GitHub displays the published address on the same settings page.

### Verify or contribute a lesson

Run `npm test` with Node.js 22+ and Git 2.28+. Each test creates a temporary repository, executes the command on its card, and compares HEAD, branch tips and commit parents with the browser model. The divergence test also checks that Git rejects the merge.

Edit [the lesson fixtures](docs/src/model.js) and [their English text](docs/src/english.js) together. Check the question, options and diagram in both languages, then rebuild the downloadable workbook with `node scripts/offline.mjs`. GitHub Actions checks the tests and that the offline file is up to date.

## 繁體中文

執行下一條 Git 指令後，HEAD 會指向哪裡？先讀提交圖、選出你的預測，再比對執行前後的變化。RefLab 有六道練習，每題只用一條指令，隨時可以切換繁體中文和英文。

### 開始試玩

[開啟離線練習檔](./RefLab.html)，按 **Download raw file** 下載，再用瀏覽器開啟 HTML。頁首可以切換語言；瀏覽器允許本機儲存時，會記住你已答對的題目。

推薦連續試玩**第 3、4 題**。兩題使用相同的提交歷史，也都執行 `git merge --ff-only fix`，唯一改變的是 `main` 的起點。你能預測 Git 會拒絕哪一次合併嗎？

| 練習 | 指令 | 觀察重點 |
| --- | --- | --- |
| 1 | `git branch search` | 建立分支時，HEAD 會跟著移動嗎？ |
| 2 | `git switch docs` | 切換分支時，哪個指標會改變？ |
| 3–4 | `git merge --ff-only fix` | 在什麼條件下可以快轉合併？ |
| 5 | `git merge --no-ff feature` | 新的合併提交有哪些父提交？ |
| 6 | `git switch --detach HEAD~1` | HEAD 分離後，main 留在哪裡？ |

### 在本機執行，或分享給學生

在儲存庫根目錄，用 Python 3 啟動網站：

```sh
python3 -m http.server 3000 --directory docs
```

開啟 `http://localhost:3000/?lang=zh-Hant&lab=3`，提交預測後即可切換「執行前」與「執行後」。在公開網站按「分享此題」，會複製包含題號與語言的連結，適合放進教材。本機網址只適用於啟動伺服器的裝置。

目前的公開版本由 `gh-pages` 分支根目錄發布。如果希望之後直接從 `docs/` 部署，請在 **Settings → Pages → Deploy from a branch** 選擇 **main** 與 **/docs** 並儲存。發布完成後，同一頁會顯示網站網址。

### 驗證或新增題目

使用 Node.js 22 以上及 Git 2.28 以上執行 `npm test`。每個測試都會建立臨時儲存庫、執行題目顯示的 Git 指令，再比對 HEAD、分支位置與父提交。分岔題也會檢查 Git 是否拒絕合併。

新增題目時，請一併更新[題目資料](docs/src/model.js)及[英文內容](docs/src/english.js)，試玩兩種語言的題目、選項與圖解，再執行 `node scripts/offline.mjs` 產生離線版。GitHub Actions 會執行測試，並檢查離線檔是否為最新版本。
