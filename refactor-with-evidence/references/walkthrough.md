# Walkthrough: Order Summary

The release contains an optional example under `examples/order-summary`. If you installed only the Skill folder, skip the example; the Skill still works.

1. Read `before.mjs`. The public `summarize` function returns entries in the order each valid key first appears. Matching is case-sensitive. Zero and negative integers are accepted. Invalid entries are skipped. The input stays unchanged, calls are independent, and a non-array throws a `TypeError`. These rules belong to this example.
2. Read `after.mjs`. The entry point coordinates the work. Named helpers handle input validation and aggregation. Do not sort the keys, discard negative amounts, or normalize case as part of the refactor.
3. From the repo root run `node examples/order-summary/verify.mjs`. It compares the two versions, reports entry-point and implementation line counts, and does not write files or access the network.

For a hypothetical follow-up, change `readEntry` to revise input validation or `accumulate` to revise aggregation. This shows where a change would go; it does not measure the time to complete a real follow-up.

## 繁中摘要

以分組結算示範：先確認原本的出現順序、負值和錯誤規則，再拆成入口、輸入判定與分組統計。從 repo 根目錄跑驗證，對照前後輸出。
