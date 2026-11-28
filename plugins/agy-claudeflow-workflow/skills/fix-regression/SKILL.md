---
name: fix-regression
description: Restore previously working behavior when a user reports a regression, a failing test, or an upgrade that changed a supported behavior.
---

# Fix a regression

1. Identify the expected behavior, observed failure, and affected code path. Reproduce the failure with the smallest available check. If reproduction is blocked, record the missing input or environment.
2. Trace the failure through the existing entry point. Check related tests, fixtures, or history when available. Keep the change scoped to the cause.
3. Run the reproduction again after the change. Add or update a focused test when existing tests would miss this specific failure. Run adjacent checks that cover behavior the change could affect.
4. Report the change and the actual checks and results. Mark the regression verified only when the relevant check passes. Record missing, blocked, and failing checks in the native Walkthrough or final reply.
