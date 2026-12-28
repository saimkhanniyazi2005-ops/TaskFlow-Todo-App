# TaskFlow — Personal Task Manager

![CI](https://github.com/saimkhanniyazi2005-ops/TaskFlow-Todo-App/actions/workflows/ci.yml/badge.svg?branch=main)
![HTML5](https://img.shields.io/badge/HTML5-markup-e34f26?logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-styles-1572b6?logo=css3&logoColor=white)
![Vanilla JavaScript](https://img.shields.io/badge/JavaScript-vanilla-f7df1e?logo=javascript&logoColor=222)
![Playwright](https://img.shields.io/badge/E2E-Playwright-2ead78?logo=playwright&logoColor=white)

TaskFlow is a responsive, browser-based task manager for planning work, tracking deadlines, and staying focused. It is built with HTML, CSS, and vanilla JavaScript; tasks stay in the browser's LocalStorage, so no account, backend, or paid API is needed.

## Project overview

TaskFlow brings task capture, prioritization, deadlines, categories, and progress into one lightweight workspace. It includes a compact dashboard, keyboard shortcuts, a Pomodoro timer, import/export, and browser reminders that run while the app is open.

## Features

- Create, edit, complete, search, filter, reorder, and delete tasks; deletion can be undone.
- Set High, Medium, or Low priority and an optional due date and time.
- Identify overdue tasks and filter the task list by status.
- Organize tasks into Personal, Study, Work, Coding, and custom lists.
- Review task totals, completion progress, and a live clock.
- Save tasks and theme preference in LocalStorage.
- Switch between light and dark themes; use the responsive mobile navigation.
- Use a 25-minute Pomodoro focus timer and keyboard shortcuts.
- Export and import task backups as JSON.
- Request browser notification permission for reminders; reminders are checked while TaskFlow is open.
- Run end-to-end browser tests with Playwright and review the generated HTML report.

## Screenshots

Desktop view:

![TaskFlow desktop screenshot](screenshots/taskflow-desktop.png)

Mobile view:

![TaskFlow mobile screenshot](screenshots/taskflow-mobile.png)

## Technology stack

- HTML5 and CSS3
- Vanilla JavaScript (no frontend framework)
- LocalStorage for client-side persistence
- Inline SVG icons
- Node.js and npm for the local server and development scripts
- Playwright Test for browser automation

## Installation

Requirements: Node.js 20 LTS or newer and npm.

```sh
git clone https://github.com/saimkhanniyazi2005-ops/TaskFlow-Todo-App.git
cd TaskFlow-Todo-App
npm ci
```

Install the Playwright Chromium browser once before running browser tests:

```sh
npx playwright install chromium
```

## Run locally

```sh
npm start
```

Open [http://localhost:4177](http://localhost:4177). Task data is scoped to the current browser and site origin. Use **Export tasks** to keep a backup before clearing site data.

## Project structure

```text
.
├── .github/
│   └── workflows/
│       └── ci.yml
├── screenshots/
│   ├── taskflow-desktop.png
│   └── taskflow-mobile.png
├── tests/
│   └── todo.spec.js
├── .gitignore
├── index.html
├── package.json
├── package-lock.json
├── playwright.config.js
├── README.md
├── script.js
└── style.css
```

## Usage

1. Select **New task**, enter a title, then choose a list and priority. A due date, time, and reminder are optional.
2. Use the checkbox on a task to mark it complete. Edit or delete it with the task actions.
3. Use the search field and status filters to narrow the list. Select a list in the sidebar to filter by category.
4. Choose **Export tasks** to save JSON, or **Import tasks** to restore a backup.
5. Enable browser notifications and allow permission to receive reminders while the page is open.

| Shortcut | Action |
| --- | --- |
| `N` | Create a task |
| `/` | Focus task search |
| `?` | Show keyboard shortcuts |
| `Esc` | Close a dialog or mobile navigation |

## Playwright testing

Run syntax checks and the end-to-end suite:

```sh
npm run check
npm test
```

The Playwright configuration starts the static server automatically. The tests cover adding/editing tasks, completion, search and status filters, delete confirmation and undo, independent undo actions, priority and overdue behavior, theme persistence, refresh persistence, and mobile overflow/navigation. Playwright writes an HTML report to `playwright-report/`; open it with:

```sh
npm run test:report
```

The GitHub Actions workflow runs the checks and browser tests on pushes and pull requests. Its HTML report is uploaded as a workflow artifact.

## Future improvements

- Optional account-based sync across devices.
- Installable offline support with a service worker.
- Recurring tasks and configurable focus-session lengths.

## Author

**Saim Niyazi** · [GitHub profile](https://github.com/saimkhanniyazi2005-ops)
