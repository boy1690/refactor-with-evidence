# 發布前驗證

2026-12-01，Windows。三個客戶端都使用新的隔離測試資料夾，載入內容相同的 Skill，沒有在日常專案安裝，也沒有呼叫模型。

| 客戶端 | 版本 | 驗證結果 |
| --- | --- | --- |
| Codex CLI | 0.146.0 | app-server 的 skills/list 找到 .agents/skills 裡的 refactor-with-evidence，顯示已啟用，路徑確實指向隔離副本。 |
| Claude Code | 2.1.220 | 初始化回傳的指令清單找到 .claude/skills 裡的 refactor-with-evidence。 |
| Pi CLI | 1.4.0／Node 24.18.0 | 只信任該隔離專案的這次執行後，get_commands 列出 skill:refactor-with-evidence。未信任時沒有列出。 |

此外，Skill 格式通過檢查，ZIP 解壓後從 README 的指令重跑示範：7,381 組同輸入比對一致，入口 29 → 9，實作總行數 29 → 23。

這證明三個客戶端能辨識 Skill，以及示範本身可重跑。沒有要求各 Agent 生成重構，也不宣稱所有版本、平台或程式語言都做過實測。
