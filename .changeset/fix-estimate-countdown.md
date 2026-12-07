---
"@skip-go/widget": patch
---

Fix the estimated time countdown on the swap execution page so it counts down from a fixed deadline and stops at 0, instead of restarting or running a stale timer when the page re-renders.
