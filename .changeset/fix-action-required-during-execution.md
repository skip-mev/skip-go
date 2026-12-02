---
"@skip-go/widget": patch
"@skip-go/client": patch
---

Stop showing the Action Required page while a multi-transaction route is still executing. Another open tab tracking the route from stored history saw tx 1 done and tx 2 not sent yet, and wrote "incomplete" to the shared history. The executing tab now treats "incomplete" as in progress until its own execution ends, so it neither redirects to that page nor shows the Confirm button again, and a cancelled route status subscription no longer reports anything.
