# 段考講評

課堂用 PWA：段考試卷逐題講評。配色沿用 Workbook 隨身讀（米色紙張、黑色細線、橘色重點），版面沿用學測作文講評（上方標題＋考卷切換＋字級，分頁列；左邊考卷、右邊編號解析卡）。

- 網址：https://shuanmaker-web.github.io/exam-review/
- 目前收錄：松山高中 115-1 高三英文第二次期中考（1–72 題）
- 分頁：詞彙題、綜合測驗、文意選填、篇章結構、閱讀測驗、混合題、非選擇題、答案總表
- 學生使用說明（開啟、加入主畫面）：[guide.jpg](guide.jpg)、[guide.pdf](guide.pdf)（可點連結）
- 點空格／題號或右側卡片的「答案」揭曉答案（文章同步標出證據句），「解析」顯示說明；「全部答案」一次顯示；← → 鍵收回／揭曉下一題
- 點英文單字或片語，顯示繁體中文 2 秒（離線詞庫 `gloss.js`）

## 檔案
- `index.html`：介面與程式
- `data.js`：考卷內容（`window.EXAMS`，每份考卷一筆；格式說明在檔案開頭）
- `gloss.js`：點字翻譯詞庫（`英文|中文` 一行一筆，新增考卷時補上沒收錄的字）
- `manifest.webmanifest`、`sw.js`、`icon-*.png`、`apple-touch-icon.png`：PWA 設定

## 新增一份考卷
在 `data.js` 的 `EXAMS` 陣列加一筆，上方會多一顆考卷按鈕。

## 學生使用說明
`guide.jpg`／`guide.pdf`：給學生的一張圖（PDF 版的 QR code、網址、按鈕都可直接點開），含 QR code 與 iPhone Safari／Android Chrome 加入主畫面的步驟。

## 改版
修改內容後把 `sw.js` 第一行的 `exam-review-v1` 版本號往上加，iPad 才會抓到新版。
