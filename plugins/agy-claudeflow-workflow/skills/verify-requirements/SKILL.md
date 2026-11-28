---
name: verify-requirements
description: Check an existing implementation, fix, or deliverable against user requirements and report observed acceptance results.
---

# Verify against requirements

1. Derive individual acceptance items from the user's request, approved plan, or spec. Clarify a missing requirement only when it changes the expected result.
2. Match each item to a repeatable check, such as a focused test, output comparison, file readback, or UI interaction. Prefer the project's normal verification commands. Inspect the result or artifact for each check.
3. Record each item, what was actually run or inspected, the expected and observed result, and its status. A failed check stays failed even when the check itself ran successfully. Mark unavailable checks as blocked or unverified, with the reason.
4. Summarize what passed and what remains open. For substantive work, put the evidence and relevant diffs or screenshots in the native Walkthrough when available. Keep the review within the requested scope.
