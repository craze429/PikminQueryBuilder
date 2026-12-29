# Pikmin Bloom 搜尋字串產生器

一個專為 Pikmin Bloom 設計的搜尋字串組合工具，透過點擊按鈕快速產生搜尋條件，再複製到遊戲中使用。

線上版本：[craze429.github.io/PikminQueryBuilder](https://craze429.github.io/PikminQueryBuilder/)

![畫面截圖](docs/screenshot.png)

## 功能

- 選擇皮克敏的**狀態**：葉子、花苞、開花、花朵、枯萎
- 選擇皮克敏的**種類**：紅色、黃色、藍色、紫色、白色、羽翅、岩石、冰凍
- 選擇**標籤**：喜愛、飾品、未滿四星、四星以上、自訂親密度
- 使用**邏輯運算**：不是（NOT）、並且（AND）、或（OR）
- 搜尋字串可輸出為**繁體中文、英文或日文**；切換語言時會保留已選條件、運算符與親密度範圍
- 一鍵複製結果到剪貼簿
- 支援 PWA，可安裝到手機主畫面

請將「搜尋字串語言」設成和 Pikmin Bloom 遊戲內設定相同的語言。依照[官方文字搜尋說明](https://scopelyexplore.helpshift.com/hc/zh-hant/11-pikmin-bloom/faq/2138-text-search-function/)，遊戲只接受目前語言的搜尋關鍵字。網站介面仍為繁體中文，並會記住上次選擇的輸出語言。

例如「紅色」＋「並且」＋「不是」＋「花苞」：

| 繁體中文 | English | 日本語 |
| --- | --- | --- |
| `紅色 & !花苞` | `red & !bud` | `赤 & !つぼみ` |

## 本地開發

```bash
npm install
npm run generate-certs   # 產生自簽 SSL 憑證
npm start                # 啟動伺服器（HTTPS :3443）
```

## 部署

```bash
npm run deploy   # 發佈到 GitHub Pages（gh-pages branch）
```
