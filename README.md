# Refactor with Evidence

**Find the right thing to split. Keep the behavior. Make the next change easier.**

Refactor with Evidence is an open-source Agent Skill for improving **code maintainability** without intentionally changing observable behavior. It gives coding agents a repeatable workflow for oversized functions, mixed responsibilities, and hard-to-review changes. Use the same `SKILL.md` with Codex, Claude Code, Pi, or any agent that can read the instructions.

[Try the example](#try-it-in-30-seconds) · [Install the Skill](#install-the-skill) · [See a real case](#a-real-refactor-1097--60-lines-at-the-entry-point) · [繁中說明](#繁中說明)

## The next change is the real test

A 1,000-line file is easy to flag. The harder question is **where the next change belongs**. Splitting a file can help, but moving code into more files is not automatically an improvement. This Skill asks the agent to show which responsibility is now easier to find, what must stay the same, and what evidence backs that up.

Use it when an agent proposes to split a large module, a follow-up feature keeps touching unrelated code, or a refactor looks tidy but is hard to verify. Skip it when you actually want to change behavior, or when keeping two pieces together makes the change easier to follow.

## See what you are about to touch

![Screenshot of a nested codebase treemap with src/lib and its descendant folders highlighted, unrelated folders dimmed, and a ranked file list on the right](docs/treemap-preview.png)

This is a real screenshot of the HTML treemap with **synthetic file names and illustrative line counts**, not a screenshot of a private repository. Larger rectangles represent more source lines, and nested boxes show what is inside a folder. Selecting `src/lib` highlights its entire subtree before you zoom in. Use this kind of map to find places worth inspecting, not to decide what must be split.

The treemap is an optional visualization. **This repo ships the Skill and a runnable example, not the interactive treemap tool.** You can follow the same workflow using the code and tests alone.

## A real refactor: 1,097 → 60 lines at the entry point

A real layout module went from a **1,097-line entry file to a 60-line entry file**. After extraction, the implementation totaled **1,263 lines**. The gain was finding input preparation, layout, and post-processing in distinct places; the total code did not shrink.

![An anonymized layout module before and after refactoring, showing entry-point and implementation line counts separately](docs/real-case-en.svg)

A separate canvas case tested the idea in actual maintenance work: adding “automatically place a selected deliverable on the canvas” added **10 lines to the existing coordinator** and put the new behavior in a **326-line module**. The five previously extracted modules stayed unchanged. That shows where the new behavior landed. It is not a claim about how long the same change would have taken on the old architecture.

## Try it in 30 seconds

From the repository root with Node.js 20 or later:

```sh
node examples/order-summary/verify.mjs
```

No dependencies to install and no network requests. Compare [the original code](examples/order-summary/before.mjs) with [the refactor](examples/order-summary/after.mjs).

| What we measured | Before | After |
| --- | ---: | ---: |
| Entry-point lines | 29 | 9 |
| Total implementation lines (excluding tests) | 29 | 23 |
| Same-input comparisons | | 7,381 matched |

Separate checks cover ordering, error behavior, zero and negative amounts, and other boundary cases. Read the [walkthrough](refactor-with-evidence/references/walkthrough.md) to see why the validation and aggregation helpers were extracted. The tests cover this example; they do not prove equivalence for all JavaScript inputs.

## What the Skill asks the agent to do

1. **Analyze first.** Pick one responsibility and explain which future change would become simpler. Keep code together when it usually changes together.
2. **Capture a baseline.** Record observable outputs, ordering, errors, and relevant side effects. Run the relevant tests before editing.
3. **Change one thing.** Extract code behind a clear name and keep the external behavior the same. Do not hide a bug fix in the refactor.
4. **Show the evidence.** Reuse the same tests and inputs. Report entry-point size and total implementation size separately, along with what was not verified.

## Install the Skill

Copy the entire `refactor-with-evidence/` directory, preserving its name. No platform-specific edits to [SKILL.md](refactor-with-evidence/SKILL.md) are needed.

| Agent | Project location and invocation |
| --- | --- |
| [Codex](https://learn.chatgpt.com/docs/build-skills#where-codex-loads-local-skills) | `.agents/skills/`; select or mention `$refactor-with-evidence`. |
| [Claude Code](https://code.claude.com/docs/en/skills) | `.claude/skills/`; invoke `/refactor-with-evidence`. |
| [Pi](https://github.com/earendil-works/pi/blob/main/packages/coding-agent/docs/skills.md) | `.agents/skills/`; review and trust the project, then invoke `/skill:refactor-with-evidence`. |
| Other agents | Follow the client's [Agent Skills](https://agentskills.io/specification) instructions, or give it the Skill file directly. Editing and test execution depend on the client and its permissions. |

**Start with analysis only:**

> Use Refactor with Evidence to review the file I select. Identify one responsibility worth extracting, state what behavior must stay the same, and tell me how you would test it. Do not edit yet.

**Then apply one agreed change:**

> Extract only the responsibility we agreed on. Run the same tests before and after. Report observable differences, entry-point lines, total implementation lines, and anything you could not verify. Stop if a new test fails.

## FAQ

**Is this a Claude-only Skill?** No. We verified discovery in Codex, Claude Code, and Pi. This was a loader check, not proof that every model follows the workflow. [See the verification record](docs/verification.md).

**Does it work with Python, C++, or Rust?** The workflow is language-independent; use your project's own test tools. The runnable example is JavaScript, and the repository does not provide automatic function parsing or claim runtime verification for other languages.

**Will it always reduce the line count?** No. A clearer boundary can make code easier to maintain while leaving total size unchanged or even increasing it. Report both numbers and show what improved for the next change.

If this saved you a messy refactor, [star the repo](https://github.com/boy1690/refactor-with-evidence) so you can find it again. If you have a reproducible case, [share it in Issues](https://github.com/boy1690/refactor-with-evidence/issues) using public or synthetic data.

## 繁中說明

**不是把程式拆成越多小塊越好，而是下一張工單來時，知道該去哪裡改、改完怎麼驗。** 先做唯讀分析、列出不能變的行為，再小步拆分，前後用同一批輸入和測試核對。入口行數與整組實作總行數分開報。

上方是 HTML 樹圖的實際截圖，使用虛構專案。大方塊裡顯示子資料夾和檔案；選取資料夾會高亮整個範圍。互動樹圖工具本身未收入此 repo。[中文範例圖](docs/before-after.svg)｜[中文真實案例圖](docs/real-case.svg)

Codex、Pi 放 `.agents/skills/`，Claude Code 放 `.claude/skills/`。三個平台用同一份 `SKILL.md`。

License: [MIT](LICENSE).
