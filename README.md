# G 計劃 G-01 網站
- 本機預覽：`python3 -m http.server`；建置：`npm run build`
- 部署：推到 main 分支，於 Settings → Pages 將 Source 設為 GitHub Actions。資源皆為相對路徑。
- `?lite=1` 強制降級版，`?lite=0` 強制完整版。

| 元件 | 版本 | 授權 | 用途 |
|---|---|---|---|
| motion | 12.23.26 | MIT | 文字進場 |
| vanilla-tilt | 1.8.1 | MIT | 卡片傾斜 |

由 jsDelivr 載入；載入失敗時改用原生實作。極光、磁吸與視差為自寫程式。
品牌名稱、產品功能、文案與 hello@example.com 為示範內容，上線前請替換。

圖片 `assets/g01.webp` 為專案提供的概念圖，公開前請確認使用權。

## qw789412-stack 的一鍵更新

本資料夾為獨立的 `robot` 專案，不會覆蓋原個人履歷。將 ZIP 解壓縮後保留完整資料夾結構。

1. 首次在 https://github.com/new 建立 Public repository，名稱 `robot`，不要初始化 README、.gitignore 或 License。
2. 檢查要公開的網頁及概念圖；網站原稿的 hello@example.com 是範例信箱，薪資數據及圖片使用權需確認。
3. 雙擊 `update-robot.bat`。第一次登入若跳出裝置驗證，依畫面到 GitHub 輸入自己的驗證碼，不需提供給任何人。
4. 推送成功後到 https://github.com/qw789412-stack/robot/settings/pages ，Source 選 GitHub Actions。
5. 若第一輪部署在設定 Pages 前失敗，到 https://github.com/qw789412-stack/robot/actions 選 Deploy G-01 robot to GitHub Pages → Run workflow → main。
6. Actions 出現綠勾後前往 https://qw789412-stack.github.io/robot/ 。

日後修改 index.html、style.css、main.js 或 assets/ 後，再雙擊批次檔。GitHub Pages 會在成功推送及部署完成後更新，通常需要等待短暫時間。批次檔不會強制推送，不會自動合併衝突；若 origin 不符或遠端已有其他提交，會停止并顯示原因。

本部署包只含網站原始碼、概念圖和部署設定；不含原壓縮檔內的重複 g-plan-site.zip。
