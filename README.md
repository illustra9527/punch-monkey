# パンチ的猿山

小猴子パンチ拖著娃娃走路、趴在牠身上睡、推橘球、扛樹枝。每一格都是程式畫的像素圖。

[打開網頁版](https://illustra9527.github.io/punch-monkey/)　[下載 Chrome 套件](https://illustra9527.github.io/punch-monkey/punch-monkey-chrome.zip)

![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?logo=typescript&logoColor=white) ![Canvas](https://img.shields.io/badge/Canvas%202D-E34F26?logo=html5&logoColor=white) ![Chrome Extension](https://img.shields.io/badge/Chrome%20Extension-MV3-4285F4?logo=googlechrome&logoColor=white) ![Vite](https://img.shields.io/badge/Vite-646CFF?logo=vite&logoColor=white) ![Node.js](https://img.shields.io/badge/Node.js-5FA04E?logo=nodedotjs&logoColor=white) ![GitHub Pages](https://img.shields.io/badge/GitHub%20Pages-222222?logo=githubpages&logoColor=white)

![パンチ拖著娃娃走、推橘球、扛樹枝](docs/punch.gif)

這是非官方的紀念作品，和市川市動植物園無關，不收費也不募款。想幫忙園裡的動物，請看[園方的公告](https://www.city.ichikawa.lg.jp/site/zoo/54018.html)。

## 裝到電腦的 Chrome

裝好後，パンチ會在你打開的每個網頁底部走動。Windows 和 Mac 都可以用。

![套件裝好後，パンチ在網頁底部](docs/chrome.png)

1. [下載 Chrome 套件](https://illustra9527.github.io/punch-monkey/punch-monkey-chrome.zip)，解壓縮。資料夾之後不能刪，找個固定的地方放。
2. 在網址列輸入 `chrome://extensions`
3. 打開右上角的「開發人員模式」。
4. 按「載入未封裝項目」，選剛才解壓縮的資料夾。
5. 重新整理已經開著的網頁，他就出現了。

**開關和設定**：按網址列右邊的拼圖圖示，選「パンチ的猿山」。可以關掉，也可以換成整座猿山。

**更新**：重新下載，用新的檔案蓋掉原本的資料夾，再到 `chrome://extensions` 按這個套件的重新載入。不會自動更新。

**移除**：到 `chrome://extensions` 按「移除」，再刪掉資料夾。

Chrome 會提醒這個套件可以「讀取及變更你在所有網站上的資料」。要在每個網頁上顯示就需要這個權限，但它只在畫面上疊一層圖，不會讀取網頁內容，也不會連到任何網站，程式在 [`extension/content.ts`](extension/content.ts)。

## 放到手機主畫面

- **iPhone**：用 Safari 打開[網頁版](https://illustra9527.github.io/punch-monkey/)，按分享，選「加入主畫面」。
- **Android**：用 Chrome 打開[網頁版](https://illustra9527.github.io/punch-monkey/)，按右上角的選單，選「加到主畫面」。

## 使用技術

| 用途 | 技術 |
|---|---|
| 畫面和動作 | TypeScript、Canvas 2D |
| 像素圖和圖示 | Node.js，用程式算出每一格 |
| Chrome 套件 | Manifest V3、Shadow DOM |
| 建置和上線 | Vite、GitHub Actions、GitHub Pages |

## 內容

| 位置 | 放什麼 |
|---|---|
| `src/zoo.ts` | 猿山的動作：パンチ、其他猴子、飼育員、橘球 |
| `src/stage.ts` | 在畫布上播放，網頁版和套件共用 |
| `src/web.ts`、`index.html` | 網頁版 |
| `extension/` | Chrome 套件 |
| `tools/` | 畫圖、取字型、打包套件 |

```bash
pnpm install
pnpm dev      # 開發網頁版
pnpm art      # 重畫所有的圖
pnpm build    # 網頁版輸出到 dist/，套件輸出到 dist-chrome/ 並壓縮進 dist/
```

開發套件時，在 `chrome://extensions` 載入 `dist-chrome/`。要發新版，先改 `package.json` 的 `version`，推到 `main` 就會更新網頁版和下載檔。

字型是[俐方體 11 號](https://github.com/ACh-K/Cubic-11)，採用 SIL Open Font License 1.1，授權全文在 `tools/font/OFL.txt`。
