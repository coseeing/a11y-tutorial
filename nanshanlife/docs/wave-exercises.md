# 活動 8：WAVE 三頁檢測練習

三大題各三個目標，共九項。學習單沿用原本文件，學員版與助教版各一份：

- [學員版](https://docs.google.com/document/d/1vIyU9-a8tF-X5sRjB5XyGmZwi1n3kOLnt-WozMqS0qY)
- [助教版](https://docs.google.com/document/d/1gTPfW_bD1jHm8cPWogxY8_nUrQDqJxW6SEYIKK-Ge4Y)

學習單使用 `/b/test-practice/1/`～`/3/`；A 版 `/a/test-practice/1/`～`/3/` 修正下列九個條件，舊 `/test-practice/1/`～`/3/` 也使用同一套 WAVE 問題版。三頁之間的連結維持各自版本。`/test-demo/` 保留為六大分類教學帶練。

| 頁面 | 位置 | WAVE 分類／項目 | 刻意條件 | A 版修正 |
| --- | --- | --- | --- | --- |
| 1 | 前往課程內容箭頭 | Errors／`link_empty` | 圖示隱藏且連結未命名 | 具用途的 aria-label |
| 1 | 活動海報 | Errors／`alt_missing` | 未提供 alt | 等值活動資訊 |
| 1 | 課程快訊相鄰連結 | Alerts／`link_redundant` | 兩連結同指場次區塊 | 合併為一個連結 |
| 2 | 當天會做什麼 | Alerts／`heading_skipped` | h2 後直接使用 h4 | 使用 h3 |
| 2 | 下午場表格 | Alerts／`table_layout` | 只有 td，缺少表頭語意 | 共用 Table 的 th 表頭 |
| 2 | 主辦單位標誌 | Alerts／`alt_suspicious` | alt 為 image | 合適單位名稱 |
| 3 | 報到提醒文字 | Contrast Errors／`contrast` | #b0b0b0 小字、#ffffff 背景 | #1f4147 文字 |
| 3 | 姓名欄位 | Errors／`label_missing` | 可見文字與欄位未關聯 | 正確 label for |
| 3 | 電子信箱說明 | Errors／`aria_reference_broken` | 描述參照的 ID 不存在 | 參照實際說明 ID |

這九項是預設檢測目標，不是整頁圖示總數。Features、Structural Elements、ARIA 會提供正常資訊。Alert 要結合內容判讀：下午場確實呈現課程、時間與名額資料，因此應有表頭；不能只因出現 Layout table 圖示就斷言所有相似元素都違規。

## 操作與紀錄

1. Chrome 開啟 B 版第 1 頁，啟動 WAVE。
2. 在 Details 選項目定位元素，使用 Reference 理解說明。
3. 逐頁操作；第 2 頁選取下午場後重新啟動 WAVE。切回上午場比較時也重新檢測。
4. 第 3 頁以 Contrast 確認文字顏色、背景顏色與對比值。
5. 紀錄分類、項目名稱、位置、發現與處理方向。無需全站掃描、設定排除、Freego 檢測碼或報告匯出。

學員頁不揭露解答；仍使用 @coseeing/ui 的 Card、Tabs、Table、Accordion、Field、Input、Checkbox、Button、Link、ArrowRightIcon。下午場以 WaveLayoutTable 包裝共用 Table，僅此教學情境把 th 改成 td。場次區連結使用 #practice-sessions，以區分導覽箭頭與快訊的目的位置，避免 A 版留下非預期的重複連結提示。

Freego 題目中的空 h1、空 title、缺 lang、缺 scope、iframe 缺 title 及缺 legend 已移除；額外的摘要、地點與技能選項保留正常語意。兩版現在包含明顯的文字對比差異，不能再宣稱所有外觀完全相同。報名使用虛構資料，不會傳送或儲存。

## 驗證

`npm test` 驗證九個條件、A 版修正、入口文件與互動。另以本機 Chrome 已安裝的 WAVE 3.3.4.0 檢測引擎，對建置後的六個 A/B 頁面執行實際規則；第 2 頁先選下午場再檢測。擴充套件檔案僅在本機執行，不重新發布或放入專案。

工具沒有顯示錯誤不代表完整無障礙；課前仍應在授課瀏覽器上確認擴充套件可用及題目結果。官方參考：[WAVE 項目文件](https://wave.webaim.org/api/docs?format=html)。
