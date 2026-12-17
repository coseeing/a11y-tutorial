# 工作坊 A（4）、B（1）～（3）：範例頁

教材各單元「規劃.md」附錄 A 的範例頁（工作坊 A（4）鍵盤與焦點、B（1）文件的語意、B（2）螢幕閱讀器的互動與回饋、B（3）表單的無障礙）。虛構網站「好好學」線上課程平台的五個頁面，各有 A 版（良好）與 B 版（有問題）：

| 頁面 | A 版 | B 版 | 用途 |
|---|---|---|---|
| 最新消息頁 | `/a/news/` | `/b/news/` | 活動 4 至活動 7 前後的講解與示範 |
| 服務條款頁 | `/a/terms/` | `/b/terms/` | 活動 4：閱讀服務條款（學習單 4） |
| 課程場次頁 | `/a/sessions/` | `/b/sessions/` | 活動 5：查詢課程場次（學習單 5） |
| 課程詳情頁 | `/a/course/` | `/b/course/` | 活動 6：收藏與報名課程（學習單 6） |
| 預約試聽頁 | `/a/trial/` | `/b/trial/` | 活動 7：預約試聽（學習單 7） |

另有工作人員索引頁 `/staff/`、學員首頁 `/`、主辦單位公告 `/notice/`、註冊完成 `/done/`、雲端 Windows 環境(for mac)說明 `/cloud-windows/`。

- **雲端 Windows 環境(for mac)說明 `/cloud-windows/`**：工作人員索引頁 `/staff/` 最底部「雲端 Windows 環境(for mac)」連到這裡，學員首頁不放連結；使用 Mac 的學員需要時，由講師提供本頁網址。內容取自 Google 文件「雲端 windows 環境」的「學員操作步驟」分頁，改寫成標題、清單、連結與表格的無障礙格式。原始碼在 `src/pages/other/CloudWindowsPage.jsx`，截圖在 `public/cloud-windows/`（已轉成 WebP，第 9 張已遮蔽 Apple 帳號姓名）。文件更新時請一併更新此頁。

- **工作人員索引頁 `/staff/`**：最上方是含備忘稿的課程投影片，接著列出各頁 A 版（良好）與 B 版（有問題）的完整網址，只給講師與助教使用。頁面加上 `noindex`，不會被搜尋引擎收錄，但沒有登入保護，請勿把網址發給學員。
- **學員首頁 `/`**：練習頁的 logo 與「回教學首頁」連結都會回到這裡。依課程順序列出投影片、活動 1～8 學習單（雲端硬碟「a11y 教材內容／share」資料夾）、活動 4～7 練習頁（活動 5 另附 A 版對照）、活動 8 的 WAVE 檢測練習與三頁練習。連結文字不出現「有問題」「良好」等會透露答案的字樣，也不連到 `/staff/`。網址與學習單連結寫在 `src/pages/other/HomePage.jsx`。

工作人員索引頁另有「活動 8：無障礙檢測練習」，連到本專案的
`/b/test-practice/1/`，再依頁面連結前往第二、三頁。索引表也提供 A 版正常對照。學員首頁也列出 B 版三頁。這些頁面和既有教材使用
同一個 Vite 專案，不需要另外安裝、啟動或部署另一個專案。

| 活動 8 頁面 | A 版 | B 版（學習單） |
| --- | --- | --- |
| 活動導覽 | `/a/test-practice/1/` | `/b/test-practice/1/` |
| 課程內容 | `/a/test-practice/2/` | `/b/test-practice/2/` |
| 行前提醒 | `/a/test-practice/3/` | `/b/test-practice/3/` |

舊 `/test-practice/1/`～`/3/` 保留原本問題版供既有連結使用。

頁面原始碼在 `src/pages/practice/`，使用 `@coseeing/ui` 的 Card、Button、Link、
Table、Tabs、Accordion、Field、Input、Checkbox 等共用元件。圖片與其他資源都放在 `public/`。

活動 8 已改回 WAVE，B 版每頁三個檢測目標，共九項；A 版提供正常對照。
第 1 頁檢查連結名稱、海報 alt 與相鄰重複連結；第 2 頁檢查標題跳級、下午場表格與
可疑替代文字；第 3 頁檢查對比、姓名標籤與失效 ARIA 說明參照。
請勿修正 B 版刻意設置的目標。學員需用 WAVE 的 Details、Reference、Contrast 與 Structure 操作及判讀。

執行 `npm test` 可驗證情境與操作。九個項目及學員／助教學習單連結見
[`docs/wave-exercises.md`](docs/wave-exercises.md)。第 2 頁切換下午場後請重新啟動 WAVE；
不需要 Freego、全站掃描、排除設定或檢測碼。模擬報名不會送出或儲存個人資料。

### 正式網址

部署在 `https://accessibility.coseeing.org/a11y-tutorial/11512-nanshanlife/`：

| 頁面 | 網址 |
|---|---|
| 工作人員索引頁 | https://accessibility.coseeing.org/a11y-tutorial/11512-nanshanlife/staff/ |
| 學員首頁 | https://accessibility.coseeing.org/a11y-tutorial/11512-nanshanlife/ |
| 最新消息頁 A 版 | https://accessibility.coseeing.org/a11y-tutorial/11512-nanshanlife/a/news/ |
| 最新消息頁 B 版 | https://accessibility.coseeing.org/a11y-tutorial/11512-nanshanlife/b/news/ |
| 服務條款頁 A 版 | https://accessibility.coseeing.org/a11y-tutorial/11512-nanshanlife/a/terms/ |
| 服務條款頁 B 版 | https://accessibility.coseeing.org/a11y-tutorial/11512-nanshanlife/b/terms/ |
| 課程場次頁 A 版 | https://accessibility.coseeing.org/a11y-tutorial/11512-nanshanlife/a/sessions/ |
| 課程場次頁 B 版 | https://accessibility.coseeing.org/a11y-tutorial/11512-nanshanlife/b/sessions/ |
| 課程詳情頁 A 版 | https://accessibility.coseeing.org/a11y-tutorial/11512-nanshanlife/a/course/ |
| 課程詳情頁 B 版 | https://accessibility.coseeing.org/a11y-tutorial/11512-nanshanlife/b/course/ |
| 預約試聽頁 A 版 | https://accessibility.coseeing.org/a11y-tutorial/11512-nanshanlife/a/trial/ |
| 預約試聽頁 B 版 | https://accessibility.coseeing.org/a11y-tutorial/11512-nanshanlife/b/trial/ |
| 活動 8：檢測練習 | https://accessibility.coseeing.org/a11y-tutorial/11512-nanshanlife/test-practice/1/ |

設計與每個元件的 A／B 差異見 [`docs/design.md`](docs/design.md)。

> ⚠️ B 版的問題都是刻意埋設的（`src/lookalikes/`、`src/pages/*/*B.jsx`），請不要「修好」它們。

## 環境需求

- Node.js 20 以上
- 可以讀取 GitHub Packages 的 GitHub token（`read:packages` 權限），用來安裝 `@coseeing/ui`

## 第一次安裝

### 1. 設定 GitHub Packages 認證

Coseeing design system（[`@coseeing/ui`](https://github.com/coseeing/ui)）目前發布在 GitHub Packages，安裝前需要認證。在本專案根目錄建立 `.npmrc`，或把同樣兩行寫進使用者層級的 `~/.npmrc`（就不需要在專案內放 token）：

```
@coseeing:registry=https://npm.pkg.github.com
//npm.pkg.github.com/:_authToken=<具 read:packages 權限的 GitHub token>
```

專案內的 `.npmrc` 可能含 token，已列入 `.gitignore`，**不得提交**。`@coseeing/ui` 公開到 npm 後即可移除此設定。

### 2. 安裝本專案

```sh
npm install
```

`@coseeing/ui` 的版本寫在 `package.json`（`^1.0.0`）。要更新時執行 `npm update @coseeing/ui`。

## 開發

```sh
npm run dev      # 開發伺服器，開啟後先到工作人員索引頁 http://localhost:5173/a11y-tutorial/11512-nanshanlife/staff/
npm run lint     # oxlint
npm test         # 部署前綴、檢測情境與互動測試
```

## 部署

```sh
npm run build
```

把產出的 `dist/` 內容整個上傳到 `https://accessibility.coseeing.org` 的 `/a11y-tutorial/11512-nanshanlife/` 路徑下，也就是 `https://accessibility.coseeing.org/a11y-tutorial/11512-nanshanlife/`。預設前綴仍為 `/a11y-tutorial/11512-nanshanlife/`；部署到其他路徑時可用 `VITE_BASE_PATH` 指定，不必修改原始碼。

開頭表格的網址都相對於這個路徑，例如 A 版最新消息頁是 `https://accessibility.coseeing.org/a11y-tutorial/11512-nanshanlife/a/news/`。

### GitHub Pages 自動部署

儲存庫根目錄的 `.github/workflows/deploy-pages.yml` 會在推送到 `main` 時，依序
安裝套件、執行測試與 lint、建置 `nanshanlife/dist/`，再部署到 GitHub Pages。
也可在 Actions 頁面手動執行。三頁練習與其他教材會一起部署。

第一次使用需要在 GitHub 設定：

1. 儲存庫 **Settings → Pages → Build and deployment → Source** 選 **GitHub Actions**。
2. `@coseeing/ui` 套件的 **Package settings → Manage Actions access → Add repository**
   加入 **coseeing/a11y-tutorial**，授予 **Read**。

workflow 使用 GitHub 自動提供的 `GITHUB_TOKEN` 與 `packages: read` 安裝共用套件，
不需要把個人的 token 放進儲存庫。如果套件讀取出現 401 或 403，先確認第二步的
跨儲存庫套件權限。這些 GitHub 網站設定無法只靠提交 workflow 檔案完成。

未設定自訂網域時，預期首頁為 `https://coseeing.github.io/a11y-tutorial/`，
活動 8 學員練習第一頁為 `https://coseeing.github.io/a11y-tutorial/b/test-practice/1/`。
實際網址以部署 job 的輸出為準。workflow 會依 Pages 回傳的 `base_path`
設定 `VITE_BASE_PATH`，也支援自訂網域的根路徑。

本機重現 GitHub Pages 的建置路徑：

```sh
VITE_BASE_PATH=/a11y-tutorial npm run build
```

官方參考：[Pages workflow](https://docs.github.com/en/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages)、
[套件的 Actions 讀取權限](https://docs.github.com/en/packages/learn-github-packages/configuring-a-packages-access-control-and-visibility#ensuring-workflow-access-to-your-package)。

## 注意事項

- **發給學員的網址請保留結尾斜線**（`/b/terms/`，不是 `/b/terms`）。頁面內的連結都是相對路徑（`../../done/`），少了斜線會解析到錯誤的層級。開發伺服器會自動轉址；部署到 `https://accessibility.coseeing.org` 後，請確認主機也會把少了斜線的網址轉到有斜線的網址。
- **B 版的仿製表格只保證在筆電寬度（約 800px 以上）和 A 版外觀一致**。手機寬度下，真正的 `<table>` 會依內容調整欄寬，CSS grid 不會，兩版換行的位置會不同。
- **日曆以開啟頁面當天為「今天」**：教材中的「下週二」「11/24」等日期，請依上課當天的日期調整。
- **toast 停留 6 秒**（`src/site/toast.jsx` 的 `TOAST_DURATION`），A、B 兩版相同。
- **B 版仿製核取方塊**是模仿 Chrome 原生核取方塊畫的，並排比較時，勾勾的形狀會有些微差異。

## 其他

- `public/files/` 的兩個 PDF 是佔位檔，由 `node scripts/make-placeholder-pdfs.mjs` 產生，大小接近頁面上描述的 200KB、100KB。
- 字型 Noto Sans TC 由 Google Fonts 載入，離線時會退回系統字型。

## WAVE 檢測練習

工作人員索引頁下方的「WAVE 檢測練習」與學員首頁的「活動 8 WAVE 檢測練習」都連到 `/test-demo/`，從舊 A11yTutorial 專案搬入；保留九個 WAVE 目標範例與模擬搜尋、名額查詢、報名功能。

元件與 WAVE 官方分類對照見 [WAVE 練習說明](docs/wave-practice.md)。此頁使用 `@coseeing/ui` 共用元件，資源皆位於 `public/`。
