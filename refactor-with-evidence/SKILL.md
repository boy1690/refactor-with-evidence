---
name: refactor-with-evidence
description: Analyze or refactor tangled code without intentionally changing observable behavior. Use for oversized functions, mixed responsibilities, duplication, or a request to improve maintainability. Do not use to silently fix bugs, add features, or rewrite unrelated code.
license: MIT
---

# Refactor with Evidence

Separate deciding what to refactor from doing the work. Line counts help identify candidates; the goal is to make the next change easier to locate and verify.

## 1. Analyze first

- If asked for analysis or recommendations only, do not edit. If asked to refactor, stay within scope; do not install, deploy, push, or take other unauthorized actions.
- Inspect the largest candidate first, but do not assume it should be split first. Pick a realistic follow-up change and ask where it belongs now and after the refactor. Keep logic that always changes together in the same place. A treemap is optional; entry points, call paths, and tests are enough to start.
- Record the observable behavior that must stay the same. Where applicable, include result values and ordering, errors, public interfaces, state changes, side-effect order, cancellation, and races. Say which of these you can actually verify.

## 2. Extract one responsibility

- Run relevant existing tests against the starting version and keep the results. If coverage is missing, add characterization checks before changing behavior-sensitive code. Record pre-existing failures separately. If a baseline cannot be run, do not claim verified equivalence.
- Extract one named responsibility with clear inputs and outputs. Keep a readable coordinator where it helps. Avoid wrapper chains, shared mutable state, and indirection added for the sake of shorter files. Preserve observable behavior; report bugs separately rather than fixing them silently.
- After a small change, rerun the same tests. Where possible, compare complete outputs, errors, and effects for identical inputs. Include at least one boundary case likely to break. Investigate any new failure; do not weaken assertions or delete tests to make the refactor pass. State what was not checked.

## 3. Report the evidence

Give entry-point line count, total implementation line count for the same scope, changed files, test results, and unverified areas. Count tests separately. If useful, show where a realistic follow-up change would go. Label a simulated change as such; do not invent measured time savings.

The optional [walkthrough](references/walkthrough.md) demonstrates the workflow without installing tools or uploading project data.

## 繁中摘要

只要分析就不改檔。先列不能變的行為並跑基準，再拆一個責任，用同一批輸入與測試核對。交付時分開報入口與實作總行數，也要列出沒驗的範圍。
