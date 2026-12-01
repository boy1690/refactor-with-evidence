# Refactor with Evidence

An Agent Skill for making tangled code easier to maintain without intentionally changing what it does. **Make the next change easier to find, make, and verify.**

1. Find one responsibility worth extracting.
2. Record the behavior that must stay the same and run a baseline.
3. Refactor in a small step; compare the same tests, inputs, and observable effects.
4. Report entry-point size and total implementation size separately. A shorter entry point does not necessarily mean less code overall.

![Before and after: one mixed function becomes a small entry point with named helpers](docs/before-after-en.svg)

## Try the example

From the repository root, with Node.js 20 or later:

```sh
node examples/order-summary/verify.mjs
```

The example has no package dependencies and makes no network requests. The entry point goes from **29 to 9 lines**, and total implementation size from **29 to 23 lines**. Before and after match on **7,381 inputs**. Separate checks cover error behavior, ordering, and boundary cases. These checks are evidence for the stated scope, not proof for all JavaScript inputs.

## Install the Skill

Copy the entire `refactor-with-evidence/` folder into the appropriate location. The same [SKILL.md](refactor-with-evidence/SKILL.md) works without platform-specific edits.

| Agent | Project location and invocation |
| --- | --- |
| [Codex](https://learn.chatgpt.com/docs/build-skills#where-codex-loads-local-skills) | `.agents/skills/`; select or mention `$refactor-with-evidence`. |
| [Claude Code](https://code.claude.com/docs/en/skills) | `.claude/skills/`; invoke `/refactor-with-evidence`. |
| [Pi](https://github.com/earendil-works/pi/blob/main/packages/coding-agent/docs/skills.md) | `.agents/skills/`; review and trust the project, then invoke `/skill:refactor-with-evidence`. |
| Other agents | Follow the client's [Agent Skills](https://agentskills.io/specification) instructions, or give it the Skill file directly. File edits and test runs still depend on client permissions. |

Starter prompt: “Use this Skill to analyze the file I select. Identify one responsibility worth extracting, what behavior must stay the same, and how you would test it. Do not edit yet.”

## Real case

In one layout module, the entry point went from **1,097 to 60 lines**, while the resulting implementation totaled **1,263 lines**. The improvement was clearer ownership of input preparation, layout, and post-processing, not a reduction in total code. [See the anonymized before-and-after diagram](docs/real-case-en.svg).

## Scope and verification

The workflow is language-independent. The runnable example is JavaScript. This repository does not include a treemap tool or claim automatic function parsing for other languages. [See the client discovery and example checks](docs/verification.md).

## 繁中摘要

這是一份不綁特定 Agent 的重構 Skill。先找出值得拆的責任、寫下不可改變的行為，再小步修改並用同一批輸入驗證。**入口變短、總行數減少、原行為不變，是三件不同的事。**

Codex 和 Pi 放 `.agents/skills/`，Claude Code 放 `.claude/skills/`。都用同一份 `SKILL.md`；只想要建議時，請先下「只分析，不改檔」。[中文範例圖](docs/before-after.svg)｜[中文真實案例圖](docs/real-case.svg)

License: [MIT](LICENSE).
