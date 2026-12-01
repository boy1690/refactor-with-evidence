# Refactor with Evidence｜用證據重構

**下一個維護的人找得到、改得動、驗得出來。**

把程式整理成一個好讀的入口與各自有責任的函式。可先只做分析，確認範圍後再拆。不把「入口縮短」、「總行數減少」和「行為不變」混成同一件事。

![重構前後示意：單一入口混合輸入判定與彙總，重構後入口呼叫兩個獨立責任](docs/before-after.svg)

## 30 秒試跑

已備有 Node.js 20 以上時，從本資料夾執行：

```sh
node examples/order-summary/verify.mjs
```

這是可公開的自製範例，無套件依賴、不連網。共同檢查項目包含：首次出現順序、分大小寫、空白鍵略過、零／負值、錯誤和輸入未修改。比對的案例數由指令輸出，不代表所有 JavaScript 行為已證明等價。檢查時不使用私人專案。

## 真實案例

一個排版入口從 1,097 行縮到 60 行；拆開後實作合計 1,263 行，並不是整組程式碼減量。[看去識別前後對照圖](docs/real-case.svg)。

## 同一份 Skill，分不同方式載入

複製整個 `refactor-with-evidence/` 目錄，保留資料夾名稱，不需改寫 SKILL.md：

| Agent | 放在哪裡或怎麼用 |
| --- | --- |
| [Codex](https://learn.chatgpt.com/docs/build-skills#where-codex-loads-local-skills) | 專案的 `.agents/skills/`；在對話指定 `$refactor-with-evidence`。 |
| [Claude Code](https://code.claude.com/docs/en/skills) | 專案的 `.claude/skills/`；可輸入 `/refactor-with-evidence`。 |
| [Pi](https://github.com/earendil-works/pi/blob/main/packages/coding-agent/docs/skills.md) | 專案的 `.agents/skills/`；確認專案來源可信並依 Pi 提示允許載入後，可輸入 `/skill:refactor-with-evidence`。 |
| 其他 Agent | 有 [Agent Skills](https://agentskills.io/specification) 就依平台文件載入；沒有自動載入時，附上或打開 SKILL.md，請 Agent 依文件工作。能否讀寫、跑測試仍看平台和權限。 |

第一句可以用：「請讀這個 Skill，先唯讀分析我指定的檔案。指出一個值得拆的責任、哪些行為不能變，以及你會怎麼測。先不要改。」

**適用範圍：** 流程不綁程式語言；包內已跑的示範是 JavaScript。沒有打包矩形樹圖工具，也沒有宣稱支援 Python、C++、Rust 等函式的自動解析。

[三個客戶端的載入驗證](docs/verification.md)。授權：[MIT](LICENSE)。
