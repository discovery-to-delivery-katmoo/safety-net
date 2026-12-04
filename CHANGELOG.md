# Changelog

## 0.1.1 (5 Dec 2026)

- Money, signing in and deleting data stay risky even if that makes more than half the areas risky.

## 0.1.0 (30 Nov 2026)

First version. Two jobs:
- The plan: reads the app, groups it into areas, marks the risky ones, and writes a test plan (automatic tests first, hand checks only where code can't check), with timings: every change to an area, before every publish, weekly and monthly on the live app. Saved as TEST-PLAN.md through a prompt the person pastes.
- The change check: sizes a change as small, normal or risky; for a risky change, traces what it touches and what depends on it and picks those tests, running every test only when it can't trace with confidence, and says why; adds new tests; explains how to undo, including that going back a version doesn't undo data or database changes.
