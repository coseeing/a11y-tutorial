# 活動 8：WAVE 三頁檢測練習

第 1、2 題各四個目標，第 3 題三個，共十一項。學習單沿用原本文件，學員版與助教版各一份：

- [學員版](https://docs.google.com/document/d/1vIyU9-a8tF-X5sRjB5XyGmZwi1n3kOLnt-WozMqS0qY)
- [助教版](https://docs.google.com/document/d/1gTPfW_bD1jHm8cPWogxY8_nUrQDqJxW6SEYIKK-Ge4Y)

學習單使用 `/b/test-practice/1/`～`/3/`；A 版 `/a/test-practice/1/`～`/3/` 修正下列條件，舊 `/test-practice/1/`～`/3/` 也使用同一套 WAVE 問題版。三頁之間的連結維持各自版本。`/test-demo/` 保留為六大分類教學帶練。

| 頁面 | 位置 | WAVE 分類／項目 | 刻意條件 | A 版修正 |
| --- | --- | --- | --- | --- |
| 1 | 前往課程內容箭頭 | Errors／`link_empty` | 圖示隱藏且連結未命名 | 具用途的 aria-label |
| 1 | 活動海報 | Errors／`alt_missing` | 未提供 alt | 等值活動資訊 |
| 1 | 課程快訊相鄰連結 | Alerts／`link_redundant` | 兩連結同指場次區塊 | 合併為一個連結 |
| 1 | 課程快訊提醒文字 | Contrast Errors／`contrast` | #888888 文字、#ffffff 背景 | 加深文字 |
| 2 | 當天會做什麼 | Alerts／`heading_skipped` | h2 後直接使用 h4 | 使用 h3 |
| 2 | 下午場表格 | Alerts／`table_layout` | 只有 td，缺少表頭語意 | 共用 Table 的 th 表頭 |
| 2 | 主辦單位標誌 | Alerts／`alt_suspicious` | alt 為 image | 合適單位名稱 |
| 2 | 查看上課須知 | Contrast Errors／`contrast` | #999999 按鈕文字、#1f4147 背景 | 改用白色文字 |
| 3 | 報到提醒文字 | Contrast Errors／`contrast` | #b0b0b0 小字、#ffffff 背景 | #1f4147 文字 |
| 3 | 姓名欄位 | Errors／`label_missing` | 可見文字與欄位未關聯 | 正確 label for |
| 3 | 網頁主要語言 | Errors／`language_missing` | 網頁未宣告語言 | 宣告繁體中文 |

這十一項是預設檢測目標。Features、Structural Elements、ARIA 會提供正常資訊。Alert 要結合內容判讀，例如下午場確實呈現課程、時間與名額資料，因此應有表頭。

## 操作與紀錄

1. Chrome 開啟 B 版第 1 頁，啟動 WAVE。
2. 在 Details 選項目定位元素，使用 Reference 理解說明。
3. 逐頁操作；第 2 頁選取下午場後重新啟動 WAVE。切回上午場比較時也重新檢測。
4. 各頁以 Contrast 確認指定元素的文字顏色、背景顏色與對比值。
5. 紀錄分類、項目名稱、位置、發現與處理方向。無需全站掃描、設定排除、Freego 檢測碼或報告匯出。

學員頁不揭露解答；仍使用 @coseeing/ui 的 Card、Tabs、Table、Accordion、Field、Input、Checkbox、Button、Link、ArrowRightIcon。下午場以 WaveLayoutTable 包裝共用 Table，僅此教學情境把 th 改成 td。場次區連結使用 #practice-sessions，以區分導覽箭頭與快訊的目的位置，避免 A 版留下非預期的重複連結提示。

摘要、地點與技能選項保留正常語意。報名使用虛構資料，不會傳送或儲存。

## 驗證

`npm test` 驗證檢測條件、A 版修正、入口文件與互動。以 WAVE 檢查第 2 頁的表格時，先選下午場再檢測。

工具沒有顯示錯誤不代表完整無障礙；課前仍應在授課瀏覽器上確認擴充套件可用及題目結果。官方參考：[WAVE 項目文件](https://wave.webaim.org/api/docs?format=html)。
