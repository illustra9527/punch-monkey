# パンチ的猿山

小猴子パンチ拖著娃娃走路、趴在牠身上睡、躲進水泥塊、撿樹枝、推橘球。每一格都是程式畫的像素圖。

[打開網頁版](https://illustra9527.github.io/punch-monkey/)　[看年表](https://illustra9527.github.io/punch-monkey/#history)　[下載 Chrome 套件](https://github.com/illustra9527/punch-monkey/releases/latest/download/punch-monkey-chrome.zip)

![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?logo=typescript&logoColor=white) ![Canvas](https://img.shields.io/badge/Canvas%202D-E34F26?logo=html5&logoColor=white) ![Chrome Extension](https://img.shields.io/badge/Chrome%20Extension-MV3-4285F4?logo=googlechrome&logoColor=white) ![Vite](https://img.shields.io/badge/Vite-646CFF?logo=vite&logoColor=white) ![Node.js](https://img.shields.io/badge/Node.js-5FA04E?logo=nodedotjs&logoColor=white) ![GitHub Pages](https://img.shields.io/badge/GitHub%20Pages-222222?logo=githubpages&logoColor=white)

![パンチ趴在娃娃身上睡、拖著樹枝走、躲進水泥塊、推橘球](docs/punch.gif)

這是非官方的紀念作品，和市川市動植物園無關，不收費也不募款。想幫忙園裡的動物，請看[園方的公告](https://www.city.ichikawa.lg.jp/site/zoo/54018.html)。

## 內容

- **網頁版**：整座猴山，有其他猴子和橘球。每天 11:00 和 14:00（台灣時間），飼育員會來餵食。電腦和手機都能看。
- **年表**：從 2025 年 7 月出生到 2026 年 12 月離開，每件事都附資料來源。
- **Chrome 套件**：讓パンチ在你打開的網頁底部走動。只在你的電腦上執行，不收集任何使用者資料。

## 裝到電腦的 Chrome

Windows 和 Mac 都可以用。

![套件裝好後，パンチ在 Google 首頁的底部走動](docs/google.png)

1. [下載 Chrome 套件](https://github.com/illustra9527/punch-monkey/releases/latest/download/punch-monkey-chrome.zip)，解壓縮。資料夾之後不能刪，找個固定的地方放。
2. 在網址列輸入 `chrome://extensions`
3. 打開右上角的「開發人員模式」。
4. 按「載入未封裝項目」，選剛才解壓縮的資料夾。
5. 重新整理已經開著的網頁，他就出現了。

**看不到他？** Chrome 不讓套件在新分頁、設定頁和 Chrome 商店上顯示。新分頁長得像 Google 首頁，但它是 Chrome 自己的頁面，打開其他網站就看得到。

**設定**：按網址列右邊的拼圖圖示，選「パンチ的猿山」。剛裝好只有パンチ和娃娃，猴山、其他猴子、橘球、飼育員打勾才會出現，也可以整個關掉。

<img src="docs/settings.png" alt="設定視窗：猴山、其他猴子、橘球、飼育員的勾選框" width="410">

**更新**：重新下載，用新的檔案蓋掉原本的資料夾，再到 `chrome://extensions` 按這個套件的重新載入。不會自動更新。

**移除**：到 `chrome://extensions` 按「移除」，再刪掉資料夾。

### 隱私

只在你的電腦上執行，不收集任何使用者資料。

Chrome 會提醒這個套件可以「讀取及變更你在所有網站上的資料」。要在每個網頁上顯示就需要這個權限，但它只在畫面上疊一層圖，不會讀取網頁內容，也不會連到任何網站。設定只存在你的電腦裡。程式都公開在 [`extension/`](extension)。

## 放到手機主畫面

- **iPhone**：用 Safari 打開[網頁版](https://illustra9527.github.io/punch-monkey/)，按分享，選「加入主畫面」。
- **Android**：用 Chrome 打開[網頁版](https://illustra9527.github.io/punch-monkey/)，按右上角的選單，選「加到主畫面」。

## 使用技術

| 用途 | 技術 |
|---|---|
| 畫面和動作 | TypeScript、Canvas 2D |
| 像素圖和圖示 | Node.js，用程式算出每一格 |
| Chrome 套件 | Manifest V3、Shadow DOM |
| 字型 | [俐方體 11 號](https://github.com/ACh-K/Cubic-11)（SIL Open Font License 1.1） |
| 建置和上線 | Vite、GitHub Actions、GitHub Pages |
