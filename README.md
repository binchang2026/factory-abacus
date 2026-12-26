# 工廠算盤 Factory Abacus
12 個工廠計算：節拍、標準工時、前置時間、平衡率、人力、OEE、日產、換線批量、直通率、不良成本、看板、安全庫存。中英文。
https://binchang2026.github.io/factory-abacus/ ・ https://binchang2026.github.io/factory-abacus/en/

`node build.js` 產生網站到 `_site/`。公式都在 `src/calc.js`；有 `m:1` 的只放在目錄，不放首頁磚（要多投幾件、存貨週轉天數）。

山積表（`yamazumi.html`，中英文）：貼上工序和秒數，畫圖、算平衡率、找最好的排站；核心算法在 `src/yama.js`，18 道以內是窮舉的最佳解，三題練習的數字都是自編的。

工廠佈置圖（`layout.html`，中英文）：拖機台、排製程順序，算一件走幾公尺、一天幾公里，標出太窄的通道，並找「對調哪兩台最省」；核心算法在 `src/layout.js`，示範廠房是自編的。

產能負荷表：`capacity-load.html`，算法和操作在 `src/load.js`，文字和版面在 `src/load.page.js`。貼上訂單，看哪一台超過 100%，按一下搬單，搬不動就算加班和外包。

Bin Chang

稼動率（machine-utilization）、每人每小時產出（upph）、機台一小時成本（machine-hour-rate，中英預設值不同）：不上首頁，從目錄和相關頁進去。每個計算按「分享這張」會出一張 1200×900 的圖，連結 # 後面帶數字；「傳給 Bin 看」會把數字帶進留話視窗。

每小時生產看板（`hourly-board.html`，中英文）：算法在 `src/hour.js`，目標用累計取整數，休息會扣掉；看板內容只存在使用者的瀏覽器，連結 `#d=` 帶整張看板。列印是 A4 橫式空白表。

停機成本（`downtime-cost.html`）只算少賺的毛利，工資不另外加，加了會重複；加班補做另外列，中文用 4/3 倍、英文用 1.5 倍。庫存持有成本（`inventory-carrying-cost.html`）把倉租和人工當成不會跟著存貨變少的錢。

嵌入：任何計算頁網址加 `?embed=1` 就是給別人網站放的版本（不算進造訪數）；嵌入碼在「分享這張」的視窗裡，附一個連回來的連結。

Excel 範本：`src/static/` 的 quote-price（報價成本表，三個數量一起報；產生程式和檢查程式在總帳 hub/tools/xlsx/quote.py、test_quote.py）、capacity-load、daily-report、standard-time、oee-log、safety-stock、changeover-log、yamazumi（改善前後兩張山積圖）、first-pass-yield（直通率＋不良原因柏拉圖）、skills-matrix（多能工技能表）、production-schedule（生產排程表＋甘特圖）各有中英文，公式和網頁算法對過；示範數字是自編的。

Excel 範本總頁（`excel-templates.html`，中英文）：文字和版面在 `src/xls.page.js`，操作在 `src/xls.js`，預覽的格子在 `src/sheets.json`（從 `src/static/` 的 xlsx 抽出來）。範本改了要重抽 sheets.json。網址後面加 `#yamazumi` 這類代號會直接打開那一份。

生產排程表（`production-schedule.html`，中英文）：算法和操作在 `src/sched.js`，文字和版面在 `src/sched.page.js`。「幫我排」是 Moore–Hodgson，每台機台的遲交張數最少（和窮舉對過 500 題）；完成日和 Excel 範本同一套規則。

人員技能表（`skills-matrix.html`，中英文）：算法和操作在 `src/skill.js`，文字和版面在 `src/skill.page.js`。一個人只排一站，先讓空位最少、再讓分數最高；「少不了的人」是全員到齊時輪流拿掉一個人算出來的（和另一套算法對過 700 題）。Excel 範本只數每站幾個人會，不排人，所以兩邊的「先教誰」可能不同。

加工報價（`quote-price.html`）：〔材料＋（加工分鐘＋調機分鐘÷件數）×機台一小時÷60〕÷（1−毛利）。`calc.js` 裡的 `sn` 是這一頁自己的留話鈕文字；沒寫就用共用的那句。目錄每多一項，要測 1920×1080 和 360×640。

一年漏掉多少錢（`factory-loss.html`，中英文）：算法和操作在 `src/leak.js`，文字和版面在 `src/leak.page.js`。五個洞：停機、換線、不良、等人、庫存。訂單做得完，停掉的時間只算等的人的工資；做不完，才算少賺的錢，所以預設用「做得完」，數字比較保守。一年用 250 天。停機、不良、庫存三頁和首頁都連過來；留話會帶五個洞的金額。

加班還是請人（`overtime-or-hire.html`）：中文照勞基法，平日加班前 2 小時 4/3 倍、再 2 小時 5/3 倍，一個月 21 個工作天、一個新人給 168 小時；英文用 1.5 倍、160 小時，公式在 `fe`。雇主負擔 20% ＝ 勞退 6% ＋ 勞保就保 13% 的七成 ＋ 健保 5.17% × 60% × 1.56；每年一月要重查，健保平均眷口數現在用 2026 年的。
