# Verification

Platform checks ran on Windows on December 1, 2026. All three clients were pointed at isolated copies of the same Skill. These checks did not modify everyday projects or ask a model to perform a refactor.

| Client | Version | Result |
| --- | --- | --- |
| Codex CLI | 0.146.0 | `skills/list` discovered the Skill under the isolated project's `.agents/skills/` and reported it enabled. |
| Claude Code | 2.1.220 | The initialization command list included the Skill from the isolated project's `.claude/skills/`. |
| Pi CLI | 1.4.0 with Node.js 24.18.0 | `get_commands` listed `skill:refactor-with-evidence` after permitting the isolated project for that run; it was not listed before permission. |

The Skill format was validated. Running the README example on an unpacked release candidate matched before and after on **7,381 inputs**; entry-point lines were **29 → 9**, and implementation lines were **29 → 23**. These are client discovery and example checks, not certification of every client version, platform, or language.

## 繁中摘要

在隔離目錄確認三款客戶端能辨識這份 Skill；沒有讓模型各自重構，也不代表所有平台或版本都已驗證。
