---
"@skip-go/widget": patch
---

Stop showing the Confirm button and the Action Required page while a multi-transaction route is still executing. Another open tab tracking the route from stored history saw tx 1 done and tx 2 not sent yet, and wrote "incomplete" to the shared history, which the executing tab then rendered. The execution page now renders the route status reported by its own execution.
