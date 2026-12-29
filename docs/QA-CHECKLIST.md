# TaskFlow QA Checklist

A repeatable manual test plan for the browser-based TaskFlow app. Use it alongside the Playwright suite before releasing changes. These are planned test cases, not recorded test results.

## Setup

1. Install Node.js 20+ and run `npm ci`.
2. Run `npm start` and open http://localhost:4177 in a test browser profile.
3. Use dummy tasks only. Export a backup before testing data replacement or clearing site storage.
4. Record the browser/version, viewport, commit SHA, tester, date, actual result and evidence for each execution.

## Smoke and functional testing

| ID | Priority | Test steps | Expected result |
| --- | --- | --- | --- |
| TF-01 | High | Open the application. | Dashboard, task workspace and navigation load without a blocking error. |
| TF-02 | High | Select New task; enter a unique title; save. | Task appears in the workspace. |
| TF-03 | High | Open New task, leave name blank, then attempt to save. | No empty task is created; validation prevents submission. |
| TF-04 | High | Edit an existing task's title and description; save changes. | Updated values appear on the same task. |
| TF-05 | High | Mark a pending task completed, then mark it pending again. | Completion state updates in both directions. |
| TF-06 | High | Create two tasks with distinct titles; search for one. | Only matching tasks are shown; clearing search restores the list. |
| TF-07 | High | Complete one of two tasks; choose Completed, then All. | Completed shows only completed tasks; All shows both. |
| TF-08 | High | Delete a task, but cancel the confirmation. | Task remains in the list. |
| TF-09 | High | Delete a task, confirm, then immediately click Undo. | Task is removed and then restored. |
| TF-10 | Medium | Create a task with Study list and High priority. | Task card shows the selected list and priority. |
| TF-11 | Medium | Create a pending task with a due date/time in the past; choose Overdue. | The overdue task appears in the filtered list. |
| TF-12 | Medium | Create a task, refresh the page, and find it. | Task data persists in the same browser and origin. |
| TF-13 | Medium | Toggle dark mode and refresh. | Dark theme remains selected. |

## Backup, negative and usability testing

| ID | Priority | Test steps | Expected result |
| --- | --- | --- | --- |
| TF-14 | High | Create dummy tasks and click Export tasks. Inspect the downloaded JSON. | File contains task and category data in JSON format. |
| TF-15 | High | Export a dummy backup, modify the current task list, import the backup, and confirm replacement. | Tasks from the backup replace the current task list. |
| TF-16 | High | Attempt to import a malformed JSON file. | Error feedback appears and existing tasks remain unchanged. |
| TF-17 | High | Import a valid backup but cancel the replacement confirmation. | Current tasks remain unchanged. |
| TF-18 | Medium | At approximately 390 × 844 CSS pixels, open navigation and create a task. | Navigation is usable and the page does not require horizontal scrolling. |
| TF-19 | Medium | With no input focused, press N, Esc, / and ?. | New task opens, Esc closes it, / focuses search, and ? opens shortcuts. |
| TF-20 | Medium | Start the Pomodoro timer, pause, then resume. | Countdown progresses while running and stops while paused. |
| TF-21 | Medium | Use a browser supporting notifications; deny permission when enabling reminders. | Clear feedback is displayed without breaking task management. |
| TF-22 | Medium | Enter the literal text `<img src=x onerror=alert(1)>` as a dummy task title. | Title is displayed as text; no injected script executes. |

Reminder behavior depends on browser permissions and the app being open. This checklist does not establish security, accessibility or performance compliance; additional targeted testing is required.

## Automated regression testing

```sh
npm ci
npx playwright install chromium
npm run check
npm test
npm run test:report
```

Use `npx playwright test --headed` to observe browser actions or `npx playwright test --ui` to explore tests interactively. The existing tests are in `tests/todo.spec.js`. The CI workflow runs syntax checks and tests and uploads an HTML report to GitHub Actions. Review that report for actual outcomes.

## Execution record

| Test ID | Actual result | Status (Pass / Fail / Blocked / Not run) | Evidence / issue |
| --- | --- | --- | --- |
| TF-01 | | Not run | |

For a failed test, capture the expected vs actual behavior, steps to reproduce, severity, browser/viewport, and screenshot or trace if helpful. Retest the fix and run related regression tests before closing the issue.
