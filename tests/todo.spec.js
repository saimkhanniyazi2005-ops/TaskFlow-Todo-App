const { test, expect } = require("@playwright/test");

test.beforeEach(async ({ page }) => {
  await page.goto("/");
  await page.evaluate(() => {
    localStorage.clear();
    localStorage.setItem("taskflow-theme", "light");
  });
  await page.reload();
});

async function addTask(page, title, description = "") {
  await page.getByRole("button", { name: /New task/i }).click();
  await page.getByLabel("Task name").fill(title);
  if (description) await page.getByLabel("Description").fill(description);
  await page.getByRole("button", { name: /Save task/i }).click();
  await expect(page.getByRole("heading", { name: title })).toBeVisible();
}

test("adds and edits a task", async ({ page }) => {
  await addTask(page, "Plan the launch", "Draft milestones");
  await page.getByRole("button", { name: "Edit task" }).click();
  await page.getByLabel("Task name").fill("Plan the product launch");
  await page.getByRole("button", { name: /Save changes/i }).click();
  await expect(page.getByRole("heading", { name: "Plan the product launch" })).toBeVisible();
  await expect(page.getByText("Draft milestones")).toBeVisible();
});

test("completes, filters, and searches tasks", async ({ page }) => {
  await addTask(page, "Review notes");
  await addTask(page, "Prepare slides");
  await page.locator(".task-card").filter({ has: page.getByRole("heading", { name: "Review notes" }) })
    .getByRole("button", { name: "Mark completed" }).click();
  await page.getByRole("button", { name: "Completed", exact: true }).last().click();
  await expect(page.getByRole("heading", { name: "Review notes" })).toBeVisible();
  await expect(page.getByRole("heading", { name: "Prepare slides" })).toHaveCount(0);
  await page.getByRole("button", { name: "All", exact: true }).click();
  await page.getByRole("searchbox", { name: "Search tasks" }).fill("slides");
  await expect(page.getByRole("heading", { name: "Prepare slides" })).toBeVisible();
  await expect(page.getByRole("heading", { name: "Review notes" })).toHaveCount(0);
});

test("deletes a task after confirmation and supports undo", async ({ page }) => {
  await addTask(page, "Remove this task");
  page.once("dialog", (dialog) => dialog.accept());
  await page.getByRole("button", { name: "Delete task" }).click();
  await expect(page.getByRole("heading", { name: "Remove this task" })).toHaveCount(0);
  await page.getByRole("button", { name: "Undo" }).click();
  await expect(page.getByRole("heading", { name: "Remove this task" })).toBeVisible();
});

test("keeps undo actions attached to the task that was deleted", async ({ page }) => {
  await addTask(page, "First deleted task");
  await addTask(page, "Second deleted task");

  for (const title of ["First deleted task", "Second deleted task"]) {
    page.once("dialog", (dialog) => dialog.accept());
    await page.locator(".task-card").filter({ has: page.getByRole("heading", { name: title }) })
      .getByRole("button", { name: "Delete task" }).click();
  }

  await page.getByRole("button", { name: "Undo" }).first().click();
  await expect(page.getByRole("heading", { name: "First deleted task" })).toBeVisible();
  await expect(page.getByRole("heading", { name: "Second deleted task" })).toHaveCount(0);
  await page.getByRole("button", { name: "Undo" }).click();
  await expect(page.getByRole("heading", { name: "Second deleted task" })).toBeVisible();
});

test("sets priority and identifies overdue tasks", async ({ page }) => {
  await page.getByRole("button", { name: /New task/i }).click();
  await page.getByLabel("Task name").fill("Submit the report");
  await page.getByLabel("List").selectOption("Study");
  await page.getByLabel("Priority").selectOption("high");
  const yesterday = new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString().slice(0, 16);
  await page.getByLabel("Due date & time").fill(yesterday);
  await page.getByRole("button", { name: /Save task/i }).click();

  const task = page.locator(".task-card").filter({ has: page.getByRole("heading", { name: "Submit the report" }) });
  await expect(task.getByText("Study")).toBeVisible();
  await expect(task.getByText("High")).toBeVisible();
  await page.locator(".filter-pills [data-filter='overdue']").click();
  await expect(page.getByRole("heading", { name: "Submit the report" })).toBeVisible();
});

test("toggles dark mode and persists tasks across refresh", async ({ page }) => {
  await addTask(page, "Remember my task");
  await page.getByRole("button", { name: "Dark mode" }).click();
  await expect(page.locator("body")).toHaveClass(/dark-mode/);
  await page.reload();
  await expect(page.getByRole("heading", { name: "Remember my task" })).toBeVisible();
  await expect(page.locator("body")).toHaveClass(/dark-mode/);
});

test("keeps the task workspace usable without horizontal overflow on mobile", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await addTask(page, "Check the mobile layout");
  const hasHorizontalOverflow = await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth);
  expect(hasHorizontalOverflow).toBe(false);
  await page.getByRole("button", { name: "Open navigation" }).click();
  await expect(page.locator("#sidebar")).toHaveClass(/is-open/);
});
