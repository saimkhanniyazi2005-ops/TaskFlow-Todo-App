/* TaskFlow keeps its data in the browser so the app works without an account. */
const STORAGE_KEY = "taskflow-data-v1";
const THEME_KEY = "taskflow-theme";
const DEFAULT_CATEGORIES = ["Personal", "Study", "Work", "Coding"];
const CATEGORY_COLORS = ["#8b83ee", "#4bb99a", "#e7a53b", "#ed8a75", "#5a9ee4", "#d27bb2"];

const iconPaths = {
  check: '<path d="m5 12 4 4L19 6"/>',
  inbox: '<path d="M4 4h16v16H4z"/><path d="M4 12h4l2 3h4l2-3h4"/>',
  circle: '<circle cx="12" cy="12" r="9"/>',
  "check-circle": '<circle cx="12" cy="12" r="9"/><path d="m8 12 2.5 2.5L16 9"/>',
  "alert-circle": '<circle cx="12" cy="12" r="9"/><path d="M12 8v4"/><path d="M12 16h.01"/>',
  plus: '<path d="M12 5v14"/><path d="M5 12h14"/>',
  timer: '<circle cx="12" cy="13" r="8"/><path d="M12 9v4l2.5 1.5"/><path d="M9 2h6"/>',
  play: '<path d="m8 5 12 7-12 7z"/>',
  pause: '<path d="M8 5h3v14H8z"/><path d="M15 5h3v14h-3z"/>',
  "rotate-ccw": '<path d="M3 12a9 9 0 1 0 2.6-6.4L3 8"/><path d="M3 3v5h5"/>',
  moon: '<path d="M20.9 13A9 9 0 0 1 11 3.1 9 9 0 1 0 20.9 13Z"/>',
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.42 1.42"/><path d="m17.65 17.65 1.42 1.42"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.35 17.65-1.42 1.42"/><path d="m19.07 4.93-1.42 1.42"/>',
  keyboard: '<rect x="2" y="5" width="20" height="14" rx="2"/><path d="M6 9h.01M10 9h.01M14 9h.01M18 9h.01M8 13h.01M12 13h.01M16 13h.01M7 16h10"/>',
  "chevron-right": '<path d="m9 18 6-6-6-6"/>',
  bell: '<path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9"/><path d="M10 21h4"/>',
  upload: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="m17 8-5-5-5 5"/><path d="M12 3v12"/>',
  download: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="m7 10 5 5 5-5"/><path d="M12 15V3"/>',
  menu: '<path d="M4 6h16M4 12h16M4 18h16"/>',
  layers: '<path d="m12 2 9 5-9 5-9-5 9-5Z"/><path d="m3 12 9 5 9-5"/><path d="m3 17 9 5 9-5"/>',
  sparkles: '<path d="m12 3 1.9 5.8L20 11l-6.1 2.2L12 19l-1.9-5.8L4 11l6.1-2.2L12 3Z"/><path d="m19 14 1 2 2 1-2 1-1 2-1-2-2-1 2-1 1-2Z"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  trash: '<path d="M3 6h18"/><path d="M8 6V4h8v2"/><path d="m19 6-1 14H6L5 6"/><path d="M10 11v5M14 11v5"/>',
  "trash-2": '<path d="M3 6h18"/><path d="M8 6V4h8v2"/><path d="m19 6-1 14H6L5 6"/><path d="M10 11v5M14 11v5"/>',
  search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/>',
  edit: '<path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L8 18l-4 1 1-4Z"/>',
  x: '<path d="m18 6-12 12M6 6l12 12"/>',
  "lock-keyhole": '<rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/><circle cx="12" cy="16" r="1"/>',
  grip: '<circle cx="9" cy="5" r="1"/><circle cx="9" cy="12" r="1"/><circle cx="9" cy="19" r="1"/><circle cx="15" cy="5" r="1"/><circle cx="15" cy="12" r="1"/><circle cx="15" cy="19" r="1"/>',
  calendar: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M16 3v4M8 3v4M3 11h18"/>',
  list: '<path d="M9 6h11M9 12h11M9 18h11"/><path d="M4 6h.01M4 12h.01M4 18h.01"/>',
  undo: '<path d="M3 7v6h6"/><path d="M5.5 17a8 8 0 1 0 .2-10.2L3 13"/>'
};

const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
const icon = (name) => `<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${iconPaths[name] || iconPaths.circle}</svg>`;
const uid = () => globalThis.crypto?.randomUUID?.() || `task-${Date.now()}-${Math.random().toString(16).slice(2)}`;

function readData() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}");
    const tasks = Array.isArray(saved.tasks) ? saved.tasks.filter((task) => task && typeof task.title === "string" && task.id) : [];
    const categories = Array.isArray(saved.categories) ? saved.categories.filter((name) => typeof name === "string" && name.trim()) : [];
    return { tasks, categories: [...new Set([...DEFAULT_CATEGORIES, ...categories])] };
  } catch (error) {
    console.error("TaskFlow could not read saved tasks:", error);
    showToast("Saved tasks could not be read. Your current session is still available.", "error");
    return { tasks: [], categories: [...DEFAULT_CATEGORIES] };
  }
}

let { tasks, categories } = readData();
let activeFilter = "all";
let activeCategory = null;
let editingId = null;
let draggedId = null;
let timerSeconds = 25 * 60;
let timerRunning = false;
let timerInterval = null;
let reminderInterval = null;
let remindedTaskIds = new Set();
let notificationEnabled = false;

function saveData() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ tasks, categories }));
  } catch (error) {
    console.error("TaskFlow could not save tasks:", error);
    showToast("Changes could not be saved to this browser.", "error");
  }
}

function escapeHTML(value = "") {
  return String(value).replace(/[&<>"']/g, (char) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[char]);
}

function isOverdue(task) {
  return Boolean(!task.completed && task.dueAt && new Date(task.dueAt).getTime() < Date.now());
}

function getVisibleTasks() {
  const query = $("#search-input").value.trim().toLocaleLowerCase();
  return tasks.filter((task) => {
    const matchesFilter = activeFilter === "all" ||
      (activeFilter === "completed" && task.completed) ||
      (activeFilter === "pending" && !task.completed) ||
      (activeFilter === "overdue" && isOverdue(task));
    const matchesCategory = !activeCategory || task.category === activeCategory;
    const matchesSearch = !query || [task.title, task.description, task.category].some((value) => (value || "").toLocaleLowerCase().includes(query));
    return matchesFilter && matchesCategory && matchesSearch;
  });
}

function formatDueDate(value) {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "Invalid due date";
  const now = new Date();
  const sameDay = date.toDateString() === now.toDateString();
  const dateText = sameDay ? "Today" : new Intl.DateTimeFormat(undefined, { month: "short", day: "numeric" }).format(date);
  const timeText = new Intl.DateTimeFormat(undefined, { hour: "numeric", minute: "2-digit" }).format(date);
  return `${dateText}, ${timeText}`;
}

function renderCategories() {
  const nav = $("#category-list");
  nav.innerHTML = categories.map((category, index) => `
    <button class="nav-item ${activeCategory === category ? "is-active" : ""}" data-category="${escapeHTML(category)}">
      <span class="category-dot" style="--dot:${CATEGORY_COLORS[index % CATEGORY_COLORS.length]}"></span>
      <span>${escapeHTML(category)}</span><span class="nav-count">${tasks.filter((task) => task.category === category).length}</span>
    </button>`).join("");
  $("#task-category-input").innerHTML = categories.map((category) => `<option value="${escapeHTML(category)}">${escapeHTML(category)}</option>`).join("");
}

function renderStats() {
  const completed = tasks.filter((task) => task.completed).length;
  const pending = tasks.length - completed;
  const overdue = tasks.filter(isOverdue).length;
  const percent = tasks.length ? Math.round((completed / tasks.length) * 100) : 0;
  $("#total-stat").textContent = tasks.length;
  $("#completed-stat").textContent = completed;
  $("#pending-stat").textContent = pending;
  $("#overdue-stat").textContent = overdue;
  $("#all-count").textContent = tasks.length;
  $("#pending-count").textContent = pending;
  $("#completed-count").textContent = completed;
  $("#overdue-count").textContent = overdue;
  $("#progress-percent").textContent = `${percent}%`;
  $("#progress-fill").style.width = `${percent}%`;
  $("#progress-count").textContent = `${completed} of ${tasks.length} ${tasks.length === 1 ? "task" : "tasks"} completed`;
  $("#progress-message").textContent = percent === 100 && tasks.length ? "You did it! Take a moment to celebrate." : percent >= 60 ? "Look at you go — you're nearly there." : "Every step forward counts.";
}

function renderTask(task, index) {
  const overdue = isOverdue(task);
  const due = task.dueAt ? `<span class="task-tag due-tag ${overdue ? "is-overdue" : ""}">${icon("calendar")}${escapeHTML(formatDueDate(task.dueAt))}</span>` : "";
  const description = task.description ? `<p class="task-description">${escapeHTML(task.description)}</p>` : "";
  return `<article class="task-card ${task.completed ? "is-completed" : ""}" data-task-id="${escapeHTML(task.id)}" draggable="true" style="animation-delay:${Math.min(index * 35, 175)}ms">
    <button class="task-check" data-action="toggle" aria-label="${task.completed ? "Mark pending" : "Mark completed"}" title="${task.completed ? "Mark pending" : "Mark completed"}">${icon("check")}</button>
    <div class="task-main"><h3 class="task-title">${escapeHTML(task.title)}</h3>${description}<div class="task-meta">
      <span class="task-tag">${icon("list")}${escapeHTML(task.category || "Personal")}</span>
      <span class="task-tag priority-tag priority-${escapeHTML(task.priority || "medium")}">${escapeHTML((task.priority || "medium").charAt(0).toUpperCase() + (task.priority || "medium").slice(1))}</span>
      ${due}${task.reminder ? `<span class="task-tag" title="Reminder enabled">${icon("bell")}Reminder</span>` : ""}
    </div></div>
    <div class="task-actions"><button class="icon-button task-action" data-action="edit" aria-label="Edit task">${icon("edit")}</button><button class="icon-button task-action delete" data-action="delete" aria-label="Delete task">${icon("trash-2")}</button></div>
    <span class="drag-handle" aria-label="Drag to reorder" title="Drag to reorder">${icon("grip")}</span>
  </article>`;
}

function renderTasks() {
  const visible = getVisibleTasks();
  const list = $("#task-list");
  if (!visible.length) {
    const filtered = activeFilter !== "all" || activeCategory || $("#search-input").value.trim();
    const title = filtered ? "No tasks found" : "Your task list is clear";
    const description = filtered ? "Try a different search or filter." : "Start with one small thing you'd like to get done.";
    list.innerHTML = `<div class="empty-state"><div class="empty-illustration">${icon(filtered ? "search" : "check")}</div><h3>${title}</h3><p>${description}</p>${filtered ? "" : '<button class="button button-primary empty-add-btn"><i data-icon="plus"></i> Add your first task</button>'}</div>`;
    const emptyAdd = $(".empty-add-btn");
    if (emptyAdd) {
      emptyAdd.innerHTML = `${icon("plus")} Add your first task`;
      emptyAdd.addEventListener("click", () => openTaskModal());
    }
  } else {
    list.innerHTML = visible.map(renderTask).join("");
  }
  renderStats();
  renderCategories();
}

function showToast(message, type = "success", action) {
  const region = $("#toast-region");
  const toast = document.createElement("div");
  toast.className = "toast";
  toast.innerHTML = `${icon(type === "error" ? "alert-circle" : "check-circle")}<span>${escapeHTML(message)}</span>${action ? `<button type="button">${escapeHTML(action.label)}</button>` : ""}`;
  if (action) $("button", toast).addEventListener("click", () => {
    action.run();
    toast.remove();
  }, { once: true });
  region.append(toast);
  window.setTimeout(() => {
    toast.classList.add("is-leaving");
    window.setTimeout(() => toast.remove(), 190);
  }, action ? 6000 : 2800);
}

function setModalOpen(modal, open) {
  modal.classList.toggle("is-open", open);
  modal.setAttribute("aria-hidden", String(!open));
  document.body.classList.toggle("modal-open", open);
}

function openTaskModal(task = null) {
  editingId = task?.id || null;
  $("#modal-title").textContent = task ? "Edit task" : "Create a task";
  $("#save-task-btn").innerHTML = `${icon("check")}<span>${task ? "Save changes" : "Save task"}</span>`;
  $("#task-title-input").value = task?.title || "";
  $("#task-description-input").value = task?.description || "";
  $("#task-category-input").value = task?.category || categories[0];
  $("#task-priority-input").value = task?.priority || "medium";
  $("#task-due-input").value = task?.dueAt || "";
  $("#task-reminder-input").checked = Boolean(task?.reminder);
  $("#form-error").textContent = "";
  setModalOpen($("#task-modal"), true);
  window.setTimeout(() => $("#task-title-input").focus(), 80);
}

function closeTaskModal() { setModalOpen($("#task-modal"), false); }

function saveTask(event) {
  event.preventDefault();
  const title = $("#task-title-input").value.trim();
  if (!title) {
    $("#form-error").textContent = "Please enter a task name.";
    $("#task-title-input").focus();
    return;
  }
  const dueAt = $("#task-due-input").value;
  if (dueAt && Number.isNaN(new Date(dueAt).getTime())) {
    $("#form-error").textContent = "Please choose a valid due date and time.";
    return;
  }
  const values = {
    title,
    description: $("#task-description-input").value.trim(),
    category: $("#task-category-input").value || categories[0],
    priority: $("#task-priority-input").value,
    dueAt,
    reminder: $("#task-reminder-input").checked
  };
  if (editingId) {
    tasks = tasks.map((task) => task.id === editingId ? { ...task, ...values } : task);
    showToast("Task updated.");
  } else {
    tasks.unshift({ id: uid(), ...values, completed: false, createdAt: new Date().toISOString() });
    showToast("Task added to your list.");
  }
  saveData();
  closeTaskModal();
  renderTasks();
}

function toggleTask(id) {
  let completedNow = false;
  tasks = tasks.map((task) => {
    if (task.id !== id) return task;
    completedNow = !task.completed;
    return { ...task, completed: completedNow, completedAt: completedNow ? new Date().toISOString() : null };
  });
  saveData();
  renderTasks();
  showToast(completedNow ? "Task completed — nice work!" : "Task moved back to pending.");
}

function deleteTask(id) {
  const task = tasks.find((item) => item.id === id);
  if (!task) return;
  if (!window.confirm(`Delete "${task.title}"? You can undo this for a little while.`)) return;
  const removedTask = { task, index: tasks.findIndex((item) => item.id === id) };
  tasks = tasks.filter((item) => item.id !== id);
  saveData();
  renderTasks();
  showToast("Task deleted.", "success", {
    label: "Undo",
    run: () => {
      tasks.splice(Math.min(removedTask.index, tasks.length), 0, removedTask.task);
      saveData();
      renderTasks();
      showToast("Task restored.");
    }
  });
}

function clearCompleted() {
  const count = tasks.filter((task) => task.completed).length;
  if (!count) {
    showToast("There are no completed tasks to clear.");
    return;
  }
  if (!window.confirm(`Clear ${count} completed ${count === 1 ? "task" : "tasks"}?`)) return;
  const previousTasks = tasks;
  tasks = tasks.filter((task) => !task.completed);
  saveData();
  renderTasks();
  showToast(`${count} completed ${count === 1 ? "task" : "tasks"} cleared.`, "success", {
    label: "Undo",
    run: () => {
      tasks = previousTasks;
      saveData();
      renderTasks();
      showToast("Completed tasks restored.");
    }
  });
}

function setFilter(filter) {
  activeFilter = filter;
  activeCategory = null;
  $$(".nav-item[data-filter]").forEach((button) => button.classList.toggle("is-active", button.dataset.filter === filter));
  $$(".filter-pill").forEach((button) => button.classList.toggle("is-selected", button.dataset.filter === filter));
  const labels = { all: "All tasks", pending: "Upcoming", completed: "Completed", overdue: "Overdue" };
  $("#current-view-label").textContent = labels[filter] || "All tasks";
  $("#task-list-title").textContent = filter === "all" ? "Your tasks" : `${labels[filter]} tasks`;
  renderTasks();
}

function changeTheme() {
  const dark = document.body.classList.toggle("dark-mode");
  localStorage.setItem(THEME_KEY, dark ? "dark" : "light");
  $("#theme-label").textContent = dark ? "Light mode" : "Dark mode";
  $("#theme-icon").outerHTML = icon(dark ? "sun" : "moon").replace("<svg ", '<svg id="theme-icon" ');
}

function exportTasks() {
  const data = JSON.stringify({ version: 1, exportedAt: new Date().toISOString(), tasks, categories }, null, 2);
  const url = URL.createObjectURL(new Blob([data], { type: "application/json" }));
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = `taskflow-backup-${new Date().toISOString().slice(0, 10)}.json`;
  anchor.click();
  URL.revokeObjectURL(url);
  showToast("Your tasks were exported.");
}

async function importTasks(file) {
  if (!file) return;
  try {
    const parsed = JSON.parse(await file.text());
    if (!parsed || !Array.isArray(parsed.tasks)) throw new Error("The JSON file must contain a tasks array.");
    const importedTasks = parsed.tasks;
    const valid = importedTasks.every((task) => task && typeof task.title === "string" && task.title.trim() && typeof task.completed === "boolean");
    if (!valid) throw new Error("Each task needs a title and completion status.");
    const importedCategories = Array.isArray(parsed.categories) ? parsed.categories.filter((name) => typeof name === "string" && name.trim()) : [];
    if (!window.confirm(`Import ${importedTasks.length} tasks? This replaces the tasks currently saved in this browser.`)) return;
    tasks = importedTasks.map((task) => ({
      id: typeof task.id === "string" ? task.id : uid(),
      title: task.title.trim().slice(0, 100),
      description: typeof task.description === "string" ? task.description.slice(0, 500) : "",
      category: typeof task.category === "string" && task.category.trim() ? task.category.trim().slice(0, 30) : categories[0],
      priority: ["high", "medium", "low"].includes(task.priority) ? task.priority : "medium",
      dueAt: typeof task.dueAt === "string" && !Number.isNaN(new Date(task.dueAt).getTime()) ? task.dueAt : "",
      reminder: Boolean(task.reminder),
      completed: task.completed,
      createdAt: typeof task.createdAt === "string" ? task.createdAt : new Date().toISOString()
    }));
    categories = [...new Set([...DEFAULT_CATEGORIES, ...categories, ...importedCategories, ...tasks.map((task) => task.category)])];
    saveData();
    renderTasks();
    showToast(`${tasks.length} tasks imported.`);
  } catch (error) {
    console.error("TaskFlow import failed:", error);
    showToast(error instanceof SyntaxError ? "That file is not valid JSON." : error.message || "Could not import that file.", "error");
  } finally {
    $("#import-file").value = "";
  }
}

function addCategory() {
  const answer = window.prompt("Name your new list:");
  if (answer === null) return;
  const category = answer.trim().slice(0, 30);
  if (!category) {
    showToast("A list name can't be empty.", "error");
    return;
  }
  if (categories.some((name) => name.toLocaleLowerCase() === category.toLocaleLowerCase())) {
    showToast("That list already exists.", "error");
    return;
  }
  categories.push(category);
  saveData();
  renderCategories();
  showToast(`"${category}" list created.`);
}

function updateDateTime() {
  const now = new Date();
  $("#today-label").textContent = new Intl.DateTimeFormat(undefined, { weekday: "short", month: "short", day: "numeric" }).format(now);
  $("#clock-label").textContent = new Intl.DateTimeFormat(undefined, { hour: "numeric", minute: "2-digit", second: "2-digit" }).format(now);
  const hour = now.getHours();
  const greeting = hour < 12 ? "Good morning" : hour < 18 ? "Good afternoon" : "Good evening";
  $("#page-title").innerHTML = `${greeting}<span class="wave"> ${hour < 12 ? "☀️" : hour < 18 ? "✨" : "🌙"}</span>`;
}

function renderTimer() {
  const minutes = Math.floor(timerSeconds / 60).toString().padStart(2, "0");
  const seconds = (timerSeconds % 60).toString().padStart(2, "0");
  $("#timer-display").textContent = `${minutes}:${seconds}`;
  $("#timer-start-btn").innerHTML = `${icon(timerRunning ? "pause" : "play")}<span>${timerRunning ? "Pause" : "Start focus"}</span>`;
  $("#timer-subtitle").textContent = timerRunning ? "You're doing great. Stay with it." : "A little focus goes a long way.";
}

function toggleTimer() {
  timerRunning = !timerRunning;
  if (timerRunning) {
    timerInterval = window.setInterval(() => {
      timerSeconds -= 1;
      if (timerSeconds <= 0) {
        timerSeconds = 0;
        timerRunning = false;
        window.clearInterval(timerInterval);
        showToast("Focus session complete. Take a short break!");
      }
      renderTimer();
    }, 1000);
  } else {
    window.clearInterval(timerInterval);
  }
  renderTimer();
}

function resetTimer() {
  timerRunning = false;
  window.clearInterval(timerInterval);
  timerSeconds = 25 * 60;
  renderTimer();
}

async function enableReminders() {
  if (!("Notification" in window)) {
    showToast("This browser does not support desktop notifications.", "error");
    return;
  }
  if (Notification.permission === "denied") {
    showToast("Notifications are blocked in browser settings.", "error");
    return;
  }
  const permission = Notification.permission === "granted" ? "granted" : await Notification.requestPermission();
  if (permission !== "granted") {
    showToast("Notification permission was not granted.", "error");
    return;
  }
  notificationEnabled = !notificationEnabled;
  $("#notification-btn").classList.toggle("is-active", notificationEnabled);
  $("#notification-btn").setAttribute("aria-label", notificationEnabled ? "Disable task reminders" : "Enable task reminders");
  showToast(notificationEnabled ? "Task reminders are on." : "Task reminders are paused.");
}

function checkReminders() {
  if (!notificationEnabled || Notification.permission !== "granted") return;
  const now = Date.now();
  tasks.filter((task) => task.reminder && !task.completed && task.dueAt && !remindedTaskIds.has(task.id)).forEach((task) => {
    const due = new Date(task.dueAt).getTime();
    if (due >= now && due - now <= 60_000) {
      new Notification("TaskFlow reminder", { body: `${task.title} is due ${formatDueDate(task.dueAt)}.`, tag: task.id });
      remindedTaskIds.add(task.id);
    }
  });
}

function openShortcuts() { setModalOpen($("#shortcuts-modal"), true); }
function closeShortcuts() { setModalOpen($("#shortcuts-modal"), false); }

function handleKeyboard(event) {
  const typing = ["INPUT", "TEXTAREA", "SELECT"].includes(document.activeElement?.tagName);
  if (event.key === "Escape") {
    closeTaskModal();
    closeShortcuts();
    $("#sidebar").classList.remove("is-open");
    return;
  }
  if (typing || event.ctrlKey || event.metaKey || event.altKey) return;
  if (event.key.toLowerCase() === "n") {
    event.preventDefault();
    openTaskModal();
  } else if (event.key === "/") {
    event.preventDefault();
    $("#search-input").focus();
  } else if (event.key === "?") {
    openShortcuts();
  }
}

function setupDragAndDrop() {
  const list = $("#task-list");
  list.addEventListener("dragstart", (event) => {
    const card = event.target.closest(".task-card");
    if (!card) return;
    draggedId = card.dataset.taskId;
    card.classList.add("is-dragging");
    event.dataTransfer.effectAllowed = "move";
    event.dataTransfer.setData("text/plain", draggedId);
  });
  list.addEventListener("dragover", (event) => {
    const card = event.target.closest(".task-card");
    if (!card || card.dataset.taskId === draggedId) return;
    event.preventDefault();
    $$(".task-card").forEach((item) => item.classList.toggle("is-drop-target", item === card));
  });
  list.addEventListener("drop", (event) => {
    const target = event.target.closest(".task-card");
    if (!target || !draggedId || target.dataset.taskId === draggedId) return;
    event.preventDefault();
    const from = tasks.findIndex((task) => task.id === draggedId);
    const to = tasks.findIndex((task) => task.id === target.dataset.taskId);
    if (from < 0 || to < 0) return;
    const [moving] = tasks.splice(from, 1);
    tasks.splice(to, 0, moving);
    saveData();
    draggedId = null;
    renderTasks();
  });
  list.addEventListener("dragend", () => {
    draggedId = null;
    $$(".task-card").forEach((card) => card.classList.remove("is-dragging", "is-drop-target"));
  });
}

function init() {
  $$("[data-icon]").forEach((node) => {
    const name = node.dataset.icon;
    const replacement = icon(name).replace("<svg ", `<svg ${node.id ? `id="${escapeHTML(node.id)}" ` : ""}`);
    node.outerHTML = replacement;
  });
  if (localStorage.getItem(THEME_KEY) === "dark") {
    document.body.classList.add("dark-mode");
    $("#theme-label").textContent = "Light mode";
    $("#theme-icon").outerHTML = icon("sun").replace("<svg ", '<svg id="theme-icon" ');
  }
  $("#task-form").addEventListener("submit", saveTask);
  $("#add-task-btn").addEventListener("click", () => openTaskModal());
  $("#close-modal-btn").addEventListener("click", closeTaskModal);
  $("#cancel-modal-btn").addEventListener("click", closeTaskModal);
  $("#task-modal").addEventListener("click", (event) => { if (event.target === $("#task-modal")) closeTaskModal(); });
  $("#shortcuts-btn").addEventListener("click", openShortcuts);
  $("#close-shortcuts-btn").addEventListener("click", closeShortcuts);
  $("#shortcuts-modal").addEventListener("click", (event) => { if (event.target === $("#shortcuts-modal")) closeShortcuts(); });
  $("#theme-toggle").addEventListener("click", changeTheme);
  $("#clear-completed-btn").addEventListener("click", clearCompleted);
  $("#add-category-btn").addEventListener("click", addCategory);
  $("#search-input").addEventListener("input", renderTasks);
  $("#notification-btn").addEventListener("click", enableReminders);
  $("#import-btn").addEventListener("click", () => $("#import-file").click());
  $("#import-file").addEventListener("change", (event) => importTasks(event.target.files[0]));
  $("#export-btn").addEventListener("click", exportTasks);
  $("#timer-start-btn").addEventListener("click", toggleTimer);
  $("#timer-reset-btn").addEventListener("click", resetTimer);
  $("#mobile-menu-btn").addEventListener("click", () => $("#sidebar").classList.toggle("is-open"));
  document.addEventListener("keydown", handleKeyboard);
  $$(".nav-item[data-filter], .filter-pill").forEach((button) => button.addEventListener("click", () => setFilter(button.dataset.filter)));
  $("#category-list").addEventListener("click", (event) => {
    const button = event.target.closest("[data-category]");
    if (!button) return;
    activeCategory = activeCategory === button.dataset.category ? null : button.dataset.category;
    activeFilter = "all";
    $$(".nav-item[data-filter], .filter-pill").forEach((item) => item.classList.toggle(item.classList.contains("filter-pill") ? "is-selected" : "is-active", item.dataset.filter === "all"));
    $("#current-view-label").textContent = activeCategory || "All tasks";
    $("#task-list-title").textContent = activeCategory ? `${activeCategory} tasks` : "Your tasks";
    renderTasks();
    $("#sidebar").classList.remove("is-open");
  });
  $("#task-list").addEventListener("click", (event) => {
    const button = event.target.closest("[data-action]");
    if (!button) return;
    const id = button.closest(".task-card").dataset.taskId;
    const task = tasks.find((item) => item.id === id);
    if (button.dataset.action === "toggle") toggleTask(id);
    if (button.dataset.action === "edit" && task) openTaskModal(task);
    if (button.dataset.action === "delete") deleteTask(id);
  });
  setupDragAndDrop();
  updateDateTime();
  window.setInterval(updateDateTime, 1000);
  reminderInterval = window.setInterval(checkReminders, 15_000);
  renderTimer();
  renderTasks();
}

init();
