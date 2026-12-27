
/* =====================================
   MENTAL LOAD MONITOR
   Task Manager + Search + Filters
   Task Categories & Labels
   Daily Wellbeing History
   Interactive Calendar
   LocalStorage
===================================== */

document.addEventListener("DOMContentLoaded", () => {

    // DOM ELEMENTS
    const selectedDate = document.getElementById("selectedDate");
    const analyzeBtn = document.getElementById("analyzeBtn");
    const checkInBtn = document.getElementById("checkInBtn");
    const exportBtn = document.getElementById("exportBtn");

    const loadScore = document.getElementById("loadScore");
    const loadStatus = document.getElementById("loadStatus");
    const scoreMeter = document.getElementById("scoreMeter");

    const recommendationTitle = document.getElementById("recommendationTitle");
    const recommendationText = document.getElementById("recommendationText");
    const recommendationIcon = document.getElementById("recommendationIcon");

    const stressFactors = document.getElementById("stressFactors");
    const urgentTasks = document.getElementById("urgentTasks");
    const taskCount = document.getElementById("taskCount");

    const sleepValue = document.getElementById("sleepValue");
    const moodValue = document.getElementById("moodValue");
    const studyValue = document.getElementById("studyValue");
    const energyValue = document.getElementById("energyValue");

    const modal = document.getElementById("checkInModal");
    const closeModalBtn = document.getElementById("closeModalBtn");
    const checkInForm = document.getElementById("checkInForm");

    const toast = document.getElementById("toast");

    // TASK MANAGER ELEMENTS
    const addTaskForm = document.getElementById("addTaskForm");
    const newTaskTitle = document.getElementById("newTaskTitle");
    const newTaskDate = document.getElementById("newTaskDate");
    const newTaskPriority = document.getElementById("newTaskPriority");
    const newTaskCategory = document.getElementById("newTaskCategory");
    const newTaskRepeat = document.getElementById("newTaskRepeat");
    const enableTaskNotifications = document.getElementById("enableTaskNotifications");

    const manageTaskList = document.getElementById("manageTaskList");
    const manageTaskCount = document.getElementById("manageTaskCount");

    // TASK SEARCH AND FILTER ELEMENTS
    const taskSearch = document.getElementById("taskSearch");
    const taskStatusFilter = document.getElementById("taskStatusFilter");
    const taskPriorityFilter = document.getElementById("taskPriorityFilter");
    const taskCategoryFilter = document.getElementById("taskCategoryFilter");
    const taskSort = document.getElementById("taskSort");
    const clearTaskFilters = document.getElementById("clearTaskFilters");

    
// CALENDAR ELEMENTS
const calendarGrid = document.getElementById("calendarDays");
const calendarMonthLabel = document.getElementById("calendarMonthYear");
const prevMonthBtn = document.getElementById("prevMonth");
const nextMonthBtn = document.getElementById("nextMonth");
const calendarTodayBtn = document.getElementById("todayBtn");
const calendarSelectedDateLabel = document.getElementById("selectedCalendarDate");

const calendarTaskList = document.getElementById("calendarTaskList");
const calendarTaskCount = document.getElementById("calendarTaskCount");
// CALENDAR EVENT ELEMENTS
const addCalendarEventForm = document.getElementById("addCalendarEventForm");
const calendarEventTitle = document.getElementById("calendarEventTitle");
const calendarEventDate = document.getElementById("calendarEventDate");
const calendarEventDescription = document.getElementById("calendarEventDescription");

// EVENT STORAGE
const EVENT_STORAGE_KEY = "mentalLoadMonitorEvents";

function loadCalendarEvents() {
    try {
        const saved = localStorage.getItem(EVENT_STORAGE_KEY);
        return saved ? JSON.parse(saved) : [];
    } catch (error) {
        console.error("Unable to load calendar events:", error);
        return [];
    }
}

let calendarEvents = loadCalendarEvents();


    // STORAGE KEYS
    const TASK_STORAGE_KEY = "mentalLoadMonitorTasks";
    const WELLBEING_STORAGE_KEY = "mentalLoadMonitorWellbeing";
    const WELLBEING_HISTORY_KEY = "mentalLoadMonitorWellbeingHistory";

    const VALID_CATEGORIES = [
        "Study",
        "Work",
        "Personal",
        "Health",
        "Other"
    ];
function normalizeCategory(category) {
    const normalized = String(category || "")
        .trim()
        .toLowerCase()
        .replace(/[^a-z]/g, "");

    const matchedCategory = VALID_CATEGORIES.find(item =>
        item.toLowerCase() === normalized
    );

    return matchedCategory || "Other";
}
    // DEFAULT WELLBEING
    const DEFAULT_WELLBEING = {
        sleep: 7,
        mood: 4,
        study: 5,
        energy: 4
    };

    // CURRENT DATE
    const today = new Date();

    function dateString(date) {
        const year = date.getFullYear();
        const month = String(date.getMonth() + 1).padStart(2, "0");
        const day = String(date.getDate()).padStart(2, "0");

        return `${year}-${month}-${day}`;
    }

    selectedDate.value = dateString(today);
    newTaskDate.min = dateString(today);

    // CALENDAR CURRENT VIEW
    let calendarViewDate = new Date(
        today.getFullYear(),
        today.getMonth(),
        1
    );

    // DEMO DATA
    function getOffsetDate(offset) {
        const date = new Date(today);
        date.setDate(date.getDate() + offset);
        return dateString(date);
    }

    const demoTasks = [
        {
            title: "Complete Data Structures Assignment",
            dueDate: getOffsetDate(-3),
            priority: "High",
            category: "Study",
            status: "Pending"
        },
        {
            title: "Prepare DBMS Lab Record",
            dueDate: getOffsetDate(-2),
            priority: "High",
            category: "Study",
            status: "Pending"
        },
        {
            title: "Complete Mathematics Worksheet",
            dueDate: getOffsetDate(-1),
            priority: "Medium",
            category: "Study",
            status: "Pending"
        },
        {
            title: "Revise Operating Systems",
            dueDate: getOffsetDate(1),
            priority: "High",
            category: "Study",
            status: "Pending"
        },
        {
            title: "Review Python Notes",
            dueDate: getOffsetDate(3),
            priority: "Low",
            category: "Study",
            status: "Pending"
        }
    ];

    function createTaskId() {
        return typeof crypto !== "undefined" && crypto.randomUUID
            ? crypto.randomUUID()
            : `${Date.now()}-${Math.random().toString(36).slice(2)}`;
    }

    // NORMALIZE TASKS
    function normalizeTask(task) {

    const id = task.id || createTaskId();

    return {
        id: id,
        recurrenceId: task.recurrenceId || id,

        title: String(task.title || ""),
        dueDate: String(task.dueDate || ""),
        recurrenceDay:
    Number.isInteger(Number(task.recurrenceDay)) &&
    Number(task.recurrenceDay) >= 1 &&
    Number(task.recurrenceDay) <= 31
        ? Number(task.recurrenceDay)
        : (Number(String(task.dueDate || "").slice(8, 10)) || 1),

        priority: ["High", "Medium", "Low"].includes(task.priority)
            ? task.priority
            : "Medium",

       category: normalizeCategory(task.category),

        status: task.status === "Completed"
            ? "Completed"
            : "Pending",

        repeat: ["Daily", "Weekly", "Monthly"].includes(task.repeat)
            ? task.repeat
            : "None"
    };
}

    // LOAD TASKS
    function loadTasks() {
        try {
            const savedTasks = localStorage.getItem(TASK_STORAGE_KEY);

            if (savedTasks === null) {
                const initialTasks = demoTasks.map(normalizeTask);

                localStorage.setItem(
                    TASK_STORAGE_KEY,
                    JSON.stringify(initialTasks)
                );

                return initialTasks;
            }

            const parsedTasks = JSON.parse(savedTasks);

            if (!Array.isArray(parsedTasks)) {
                throw new Error("Saved task data is invalid.");
            }

            const normalizedTasks = parsedTasks.map(normalizeTask);

            localStorage.setItem(
                TASK_STORAGE_KEY,
                JSON.stringify(normalizedTasks)
            );

            return normalizedTasks;

        } catch (error) {
            console.error("Unable to load tasks:", error);
            return [];
        }
    }

    let tasks = loadTasks();

    function saveTasks() {
        try {
            localStorage.setItem(
                TASK_STORAGE_KEY,
                JSON.stringify(tasks)
            );

            return true;

        } catch (error) {
            console.error("Unable to save tasks:", error);
            showToast("Unable to save tasks. Check browser storage.");
            return false;
        }
    }

    // TOAST MESSAGE
    let toastTimer;

    function showToast(message) {
        if (!toast) return;

        toast.textContent = message;
        toast.classList.add("show");

        clearTimeout(toastTimer);

        toastTimer = setTimeout(() => {
            toast.classList.remove("show");
        }, 2600);
    }

    // DAILY WELLBEING HISTORY
    function loadWellbeingHistory() {
        try {
            const saved = localStorage.getItem(WELLBEING_HISTORY_KEY);

            if (saved) {
                const parsed = JSON.parse(saved);

                if (
                    parsed &&
                    typeof parsed === "object" &&
                    !Array.isArray(parsed)
                ) {
                    return parsed;
                }
            }

            return {};

        } catch (error) {
            console.error("Unable to load wellbeing history:", error);
            return {};
        }
    }

    let wellbeingHistory = loadWellbeingHistory();

    // MIGRATE OLD SINGLE CHECK-IN DATA
    try {
        const oldData = localStorage.getItem(WELLBEING_STORAGE_KEY);

        if (
            oldData &&
            Object.keys(wellbeingHistory).length === 0
        ) {
            const parsed = JSON.parse(oldData);

            if (parsed && typeof parsed === "object") {
                wellbeingHistory[dateString(today)] = {
                    sleep: Number.isFinite(Number(parsed.sleep))
                        ? Number(parsed.sleep)
                        : DEFAULT_WELLBEING.sleep,

                    mood: Number.isFinite(Number(parsed.mood))
                        ? Number(parsed.mood)
                        : DEFAULT_WELLBEING.mood,

                    study: Number.isFinite(Number(parsed.study))
                        ? Number(parsed.study)
                        : DEFAULT_WELLBEING.study,

                    energy: Number.isFinite(Number(parsed.energy))
                        ? Number(parsed.energy)
                        : DEFAULT_WELLBEING.energy
                };
            }
        }
    } catch (error) {
        console.error("Unable to migrate previous wellbeing data:", error);
    }

    function saveWellbeingHistory() {
        try {
            localStorage.setItem(
                WELLBEING_HISTORY_KEY,
                JSON.stringify(wellbeingHistory)
            );

            return true;

        } catch (error) {
            console.error("Unable to save wellbeing history:", error);
            showToast("Unable to save wellbeing history. Check browser storage.");
            return false;
        }
    }

    function loadWellbeingForDate(date) {
        const entry = wellbeingHistory[date];

        if (!entry || typeof entry !== "object") {
            return { ...DEFAULT_WELLBEING };
        }

        function validNumber(value, fallback) {
            const number = Number(value);
            return Number.isFinite(number) ? number : fallback;
        }

        return {
            sleep: validNumber(entry.sleep, DEFAULT_WELLBEING.sleep),
            mood: validNumber(entry.mood, DEFAULT_WELLBEING.mood),
            study: validNumber(entry.study, DEFAULT_WELLBEING.study),
            energy: validNumber(entry.energy, DEFAULT_WELLBEING.energy)
        };
    }

    let wellbeing = loadWellbeingForDate(selectedDate.value);

    // BACKGROUND PARTICLES
    function createParticles() {
        const container = document.getElementById("particles");

        if (!container || container.children.length > 0) return;

        for (let i = 0; i < 38; i++) {
            const particle = document.createElement("span");

            particle.className = "particle";
            particle.style.left = `${Math.random() * 100}%`;

            particle.style.animationDuration =
                `${10 + Math.random() * 20}s`;

            particle.style.animationDelay =
                `${-Math.random() * 25}s`;

            particle.style.opacity =
                `${0.2 + Math.random() * 0.5}`;

            container.appendChild(particle);
        }
    }

    let analyzedResult = null;
    let editingTaskId = null;

        // =====================================
    // INTERACTIVE CALENDAR
    // =====================================

    function renderCalendar() {

        if (!calendarGrid || !calendarMonthLabel) return;

        calendarGrid.replaceChildren();

        const year = calendarViewDate.getFullYear();
        const month = calendarViewDate.getMonth();

        calendarMonthLabel.textContent =
            calendarViewDate.toLocaleDateString("en-US", {
                month: "long",
                year: "numeric"
            });

        const firstDay = new Date(year, month, 1).getDay();
        const daysInMonth = new Date(year, month + 1, 0).getDate();

        const totalCells =
            Math.ceil((firstDay + daysInMonth) / 7) * 7;

        const todayString = dateString(today);
        const selected = selectedDate.value;

        for (let i = 0; i < totalCells; i++) {

            const dayNumber = i - firstDay + 1;
            const cellDate = new Date(year, month, dayNumber);
            const cellDateString = dateString(cellDate);

            const isCurrentMonth = cellDate.getMonth() === month;

            const dayTasks = tasks.filter(task =>
                task.dueDate === cellDateString
            );

            const dayEvents = calendarEvents.filter(event =>
                event.date === cellDateString
            );

            const pendingCount = dayTasks.filter(task =>
                task.status === "Pending"
            ).length;

            const completedCount = dayTasks.filter(task =>
                task.status === "Completed"
            ).length;

            const dayButton = document.createElement("button");

            dayButton.type = "button";
            dayButton.className = "calendar-day";
            dayButton.textContent = cellDate.getDate();
            dayButton.dataset.date = cellDateString;
            dayButton.addEventListener("dragover", event => {
    event.preventDefault();
    event.dataTransfer.dropEffect = "move";
});

dayButton.addEventListener("drop", event => {
    event.preventDefault();

    const taskId = event.dataTransfer.getData("text/plain");
    if (!taskId) return;

    const task = tasks.find(item => item.id === taskId);
    if (!task) return;

    const oldDate = task.dueDate;

    if (oldDate === cellDateString) return;

    task.dueDate = cellDateString;

    if (!saveTasks()) {
        task.dueDate = oldDate;
        return;
    }

    selectCalendarDate(cellDateString);
    refreshTaskDisplays();

    showToast("Task rescheduled successfully!");
});

            if (!isCurrentMonth) {
                dayButton.classList.add("other-month");
            }

            if (cellDateString === todayString) {
                dayButton.classList.add("today");
            }

            if (cellDateString === selected) {
                dayButton.classList.add("selected");
            }

            if (dayTasks.length > 0) {
                dayButton.classList.add("has-tasks");
            }

            if (pendingCount > 0) {
                dayButton.classList.add("has-pending-tasks");
            }

            if (dayTasks.length > 0 && pendingCount === 0) {
                dayButton.classList.add("all-tasks-completed");
            }

            if (dayEvents.length > 0) {
                dayButton.classList.add("has-events");
            }

            const taskIndicator = document.createElement("span");
            taskIndicator.className = "calendar-task-indicator";

            if (dayTasks.length > 0) {
                taskIndicator.textContent = dayTasks.length;
            }

            dayButton.appendChild(taskIndicator);

            if (dayEvents.length > 0) {
                const eventIndicator = document.createElement("span");
                eventIndicator.className = "calendar-event-indicator";
                eventIndicator.textContent = "•";
                dayButton.appendChild(eventIndicator);
            }

            dayButton.setAttribute(
                "aria-label",
                `${cellDateString}, ${dayTasks.length} tasks, ${dayEvents.length} events, ${pendingCount} pending, ${completedCount} completed`
            );

            dayButton.addEventListener("click", () => {
                selectCalendarDate(cellDateString);
            });

            calendarGrid.appendChild(dayButton);
        }

        // DISPLAY SELECTED DATE

        if (calendarSelectedDateLabel) {

            const formattedDate = new Date(
                `${selected}T12:00:00`
            ).toLocaleDateString("en-US", {
                weekday: "long",
                day: "numeric",
                month: "long",
                year: "numeric"
            });

            calendarSelectedDateLabel.textContent =
                `Selected date: ${formattedDate}`;
        }

        // DISPLAY SELECTED DATE TASKS AND EVENTS

        if (calendarTaskList && calendarTaskCount) {

            calendarTaskList.replaceChildren();

            const selectedTasks = tasks.filter(task =>
                task.dueDate === selected
            );

            const selectedEvents = calendarEvents.filter(event =>
                event.date === selected
            );

            calendarTaskCount.textContent =
                `${selectedTasks.length} tasks · ${selectedEvents.length} events`;

            if (
                selectedTasks.length === 0 &&
                selectedEvents.length === 0
            ) {
                const message = document.createElement("div");

                message.className = "empty-state";
                message.textContent =
                    "No tasks or events scheduled for this date.";

                calendarTaskList.appendChild(message);
            }

            // DISPLAY TASKS

            selectedTasks.forEach(task => {

                const item = document.createElement("div");
                item.className = "calendar-task-item";
                item.draggable = true;
item.dataset.taskId = task.id;

item.addEventListener("dragstart", event => {
    event.dataTransfer.setData("text/plain", task.id);
    event.dataTransfer.effectAllowed = "move";
});

                const title = document.createElement("strong");
                title.textContent = task.title;

                const details = document.createElement("span");

                details.textContent =
                    `${task.category} · ${task.priority} · ${task.status}`;

                item.append(title, details);

                calendarTaskList.appendChild(item);
            });

            // DISPLAY EVENTS

selectedEvents.forEach(calendarEvent => {

    const item = document.createElement("div");
    item.className = "calendar-task-item calendar-event-item";

    const title = document.createElement("strong");
    title.textContent = "📅 " + calendarEvent.title;

    const details = document.createElement("span");
    details.textContent =
        calendarEvent.description || "Calendar Event";

    // EDIT BUTTON
    const editButton = document.createElement("button");
    editButton.type = "button";
    editButton.textContent = "Edit";

    editButton.addEventListener("click", () => {

        calendarEventTitle.value = calendarEvent.title;
        calendarEventDate.value = calendarEvent.date;
        calendarEventDescription.value =
            calendarEvent.description || "";

        addCalendarEventForm.dataset.editingId =
            calendarEvent.id;

        const submitButton =
            addCalendarEventForm.querySelector('button[type="submit"]');

        submitButton.textContent = "Save Event Changes";

        addCalendarEventForm.scrollIntoView({
            behavior: "smooth",
            block: "center"
        });

        calendarEventTitle.focus();

        showToast("Editing calendar event.");
    });

    // DELETE BUTTON
    const deleteButton = document.createElement("button");
    deleteButton.type = "button";
    deleteButton.textContent = "Delete";

    deleteButton.addEventListener("click", () => {

        const previousEvents = [...calendarEvents];

        calendarEvents = calendarEvents.filter(event =>
            event.id !== calendarEvent.id
        );

        try {

            localStorage.setItem(
                EVENT_STORAGE_KEY,
                JSON.stringify(calendarEvents)
            );

        } catch (error) {

            calendarEvents = previousEvents;
            showToast("Unable to delete event.");
            return;
        }

        renderCalendar();
        showToast("Event deleted successfully!");
    });

    item.append(title, details, editButton, deleteButton);

    calendarTaskList.appendChild(item);
});
        }

    } // IMPORTANT: closes renderCalendar()


    // =====================================
    // SELECT DATE FROM CALENDAR
    // =====================================

    function selectCalendarDate(date) {

        selectedDate.value = date;

        const parsedDate = new Date(`${date}T12:00:00`);

        calendarViewDate = new Date(
            parsedDate.getFullYear(),
            parsedDate.getMonth(),
            1
        );

        wellbeing = loadWellbeingForDate(date);

        displayWellbeing();
        analyzeWorkload();
        drawMoodChart();

        renderCalendar();
    }


    // =====================================
    // PREVIOUS MONTH
    // =====================================

    if (prevMonthBtn) {

        prevMonthBtn.addEventListener("click", () => {

            calendarViewDate.setMonth(
                calendarViewDate.getMonth() - 1
            );

            renderCalendar();
        });
    }


    // =====================================
    // NEXT MONTH
    // =====================================

    if (nextMonthBtn) {

        nextMonthBtn.addEventListener("click", () => {

            calendarViewDate.setMonth(
                calendarViewDate.getMonth() + 1
            );

            renderCalendar();
        });
    }


    // =====================================
    // GO TO TODAY
    // =====================================

    if (calendarTodayBtn) {

        calendarTodayBtn.addEventListener("click", () => {

            const todayString = dateString(today);

            calendarViewDate = new Date(
                today.getFullYear(),
                today.getMonth(),
                1
            );

            selectCalendarDate(todayString);

            showToast("Returned to today's date!");
        });
    }


    // =====================================
    // ADD CALENDAR EVENT
    // =====================================
    // ADD OR UPDATE CALENDAR EVENT

if (addCalendarEventForm) {

    addCalendarEventForm.addEventListener("submit", event => {

        event.preventDefault();

        const title = calendarEventTitle.value.trim();
        const date = calendarEventDate.value;
        const description =
            calendarEventDescription.value.trim();

        if (!title || !date) {
            showToast("Please enter event title and date.");
            return;
        }

        const editingId =
            addCalendarEventForm.dataset.editingId;

        const previousEvents = calendarEvents.map(event => ({
    ...event
}));

        if (editingId) {

            const existingEvent = calendarEvents.find(event =>
                event.id === editingId
            );

            if (!existingEvent) {
                showToast("Event could not be found.");
                return;
            }

            existingEvent.title = title;
            existingEvent.date = date;
            existingEvent.description = description;

        } else {

            calendarEvents.push({
                id: createTaskId(),
                title,
                date,
                description
            });
        }

        try {

            localStorage.setItem(
                EVENT_STORAGE_KEY,
                JSON.stringify(calendarEvents)
            );

        } catch (error) {

            calendarEvents = previousEvents;

            showToast("Unable to save event.");
            return;
        }

        delete addCalendarEventForm.dataset.editingId;

        addCalendarEventForm.reset();

        const submitButton =
            addCalendarEventForm.querySelector('button[type="submit"]');

        submitButton.textContent = "+ Add Event";

        selectCalendarDate(date);

        showToast(
            editingId
                ? "Event updated successfully!"
                : "Calendar event added successfully!"
        );
    });
}
    
    // =====================================
    // TASK MANAGER
    // =====================================

    function resetTaskForm() {
        editingTaskId = null;
        addTaskForm.reset();

        newTaskPriority.value = "Medium";
        newTaskCategory.value = "Study";
        newTaskRepeat.value = "None";
        newTaskDate.min = dateString(today);

        const submitButton = addTaskForm.querySelector(
            'button[type="submit"]'
        );

        submitButton.textContent = "+ Add Task";

        const cancelButton = document.getElementById("cancelTaskEdit");

        if (cancelButton) {
            cancelButton.remove();
        }
    }

    // EDIT TASK
    function startTaskEdit(taskId) {
        const task = tasks.find(item => item.id === taskId);

        if (!task) return;

        editingTaskId = taskId;

        newTaskTitle.value = task.title;
        newTaskDate.value = task.dueDate;
        newTaskDate.min = "";
        newTaskPriority.value = task.priority;
        newTaskCategory.value = task.category || "Other";
        newTaskRepeat.value = task.repeat || "None";

        const submitButton = addTaskForm.querySelector(
            'button[type="submit"]'
        );

        submitButton.textContent = "Save Changes";

        if (!document.getElementById("cancelTaskEdit")) {
            const cancelButton = document.createElement("button");

            cancelButton.type = "button";
            cancelButton.id = "cancelTaskEdit";
            cancelButton.className = "cancel-edit-btn";
            cancelButton.textContent = "Cancel Editing";

            cancelButton.addEventListener("click", resetTaskForm);

            submitButton.insertAdjacentElement(
                "afterend",
                cancelButton
            );
        }

        addTaskForm.scrollIntoView({
            behavior: "smooth",
            block: "center"
        });

        newTaskTitle.focus();
    }

    // ADD OR UPDATE TASK
    function addOrUpdateTask(event) {

    event.preventDefault();

    const title = newTaskTitle.value.trim();
    const dueDate = newTaskDate.value;
    const priority = newTaskPriority.value;
    const category = newTaskCategory.value;
    const repeat = newTaskRepeat.value;

    if (!title || !dueDate) {
        showToast("Please complete all task details.");
        return;
    }

    if (!["High", "Medium", "Low"].includes(priority)) {
        showToast("Please select a valid priority.");
        return;
    }

    if (!VALID_CATEGORIES.includes(category)) {
        showToast("Please select a valid category.");
        return;
    }

    if (!["None", "Daily", "Weekly", "Monthly"].includes(repeat)) {
        showToast("Please select a valid repeat option.");
        return;
    }

    if (editingTaskId) {

        const task = tasks.find(item => item.id === editingTaskId);

        if (!task) {
            showToast("Task could not be found.");
            resetTaskForm();
            return;
        }

        const oldTask = { ...task };

        task.title = title;
        task.dueDate = dueDate;
        task.recurrenceDay = Number(dueDate.slice(8, 10));
        task.priority = priority;
        task.category = category;
        task.repeat = repeat;

        if (!saveTasks()) {
            Object.assign(task, oldTask);
            return;
        }

        showToast("Task updated successfully!");

    } else {

        const newTask = {
            id: createTaskId(),
            recurrenceId: createTaskId(),
            title,
            dueDate,
            recurrenceDay: Number(dueDate.slice(8, 10)),
            priority,
            category,
            status: "Pending",
            repeat
        };

        tasks.push(newTask);

        if (!saveTasks()) {
            tasks.pop();
            return;
        }

        showToast("Task added successfully!");
    }

    resetTaskForm();
    refreshTaskDisplays();
}
// GET NEXT RECURRING TASK DATE


function getNextRecurringDate(dueDate, repeat, recurrenceDay) {

    const date = new Date(`${dueDate}T12:00:00`);

    if (repeat === "Daily") {
        date.setDate(date.getDate() + 1);
    }

    else if (repeat === "Weekly") {
        date.setDate(date.getDate() + 7);
    }

    else if (repeat === "Monthly") {

        const originalDay =
            Number.isInteger(recurrenceDay) &&
            recurrenceDay >= 1 &&
            recurrenceDay <= 31
                ? recurrenceDay
                : date.getDate();

        date.setDate(1);
        date.setMonth(date.getMonth() + 1);

        const lastDay = new Date(
            date.getFullYear(),
            date.getMonth() + 1,
            0
        ).getDate();

        date.setDate(Math.min(originalDay, lastDay));
    }

    return dateString(date);
}

// ENABLE TASK NOTIFICATIONS

function requestTaskNotificationPermission() {

    if (!("Notification" in window)) {
        showToast("Your browser does not support notifications.");
        return;
    }

    Notification.requestPermission().then(permission => {

        if (permission === "granted") {
            showToast("Task reminders enabled successfully!");
            checkTaskReminders();
        }

        else if (permission === "denied") {
            showToast("Notification permission was denied.");
        }

        else {
            showToast("Please allow notifications to enable reminders.");
        }

    });
}
// CHECK TASK REMINDERS

function checkTaskReminders() {

    if (!("Notification" in window)) return;

    if (Notification.permission !== "granted") return;

   let notifiedReminders = {};

try {
    const savedNotifications = localStorage.getItem(
        "mentalLoadMonitorNotifiedReminders"
    );

    notifiedReminders = savedNotifications
        ? JSON.parse(savedNotifications)
        : {};

    if (
        !notifiedReminders ||
        typeof notifiedReminders !== "object" ||
        Array.isArray(notifiedReminders)
    ) {
        notifiedReminders = {};
    }

} catch (error) {
    console.error("Unable to load notification history:", error);
    notifiedReminders = {};
}

    const pendingTasks = tasks.filter(task =>
        task.status === "Pending"
    );

    const overdueTasks = pendingTasks.filter(task =>
        task.dueDate < today
    );

    const todayTasks = pendingTasks.filter(task =>
        task.dueDate === today
    );

   const overdueKey = `overdue-${today}`;

if (overdueTasks.length > 0 && !notifiedReminders[overdueKey]) {

    new Notification("Overdue Tasks", {
        body: `You have ${overdueTasks.length} overdue task(s).`
    });

    notifiedReminders[overdueKey] = true;
}

   const todayKey = `today-${today}`;

if (todayTasks.length > 0 && !notifiedReminders[todayKey]) {

    new Notification("Tasks Due Today", {
        body: `You have ${todayTasks.length} task(s) due today.`
    });

    notifiedReminders[todayKey] = true;
} // STEP 8: SAVE NOTIFICATION HISTORY
   try {
    localStorage.setItem(
        "mentalLoadMonitorNotifiedReminders",
        JSON.stringify(notifiedReminders)
    );
} catch (error) {
    console.error("Unable to save notification history:", error);
}

}

    // COMPLETE / UNDO TASK
   function toggleTaskStatus(taskId) {

    const task = tasks.find(item => item.id === taskId);

    if (!task) return;

    const previousStatus = task.status;

    task.status = task.status === "Completed"
        ? "Pending"
        : "Completed";

    let nextTask = null;

    if (
        task.status === "Completed" &&
        task.repeat &&
        task.repeat !== "None"
    ) {

      const nextDate = getNextRecurringDate(
    task.dueDate,
    task.repeat,
    task.recurrenceDay
);

        const alreadyExists = tasks.some(item =>
            item.recurrenceId === task.recurrenceId &&
            item.dueDate === nextDate &&
            item.status === "Pending"
        );

        if (!alreadyExists) {

            nextTask = {
                id: createTaskId(),
                recurrenceId: task.recurrenceId,
                title: task.title,
                dueDate: nextDate,
                recurrenceDay: task.recurrenceDay,
                priority: task.priority,
                category: task.category,
                status: "Pending",
                repeat: task.repeat
            };

            tasks.push(nextTask);
        }
    }

    if (!saveTasks()) {

        task.status = previousStatus;

        if (nextTask) {
            tasks = tasks.filter(item =>
                item.id !== nextTask.id
            );
        }

        return;
    }

    refreshTaskDisplays();

    if (nextTask) {
        showToast(`Next task scheduled for ${nextTask.dueDate}!`);
    } else {
        showToast(
            task.status === "Completed"
                ? "Task marked as completed!"
                : "Task marked as pending!"
        );
    }
}

    // DELETE TASK
    function deleteTask(taskId) {
        const index = tasks.findIndex(item => item.id === taskId);

        if (index === -1) return;

        const confirmed = confirm(
            "Are you sure you want to delete this task?"
        );

        if (!confirmed) return;

        const deletedTask = tasks.splice(index, 1)[0];

        if (!saveTasks()) {
            tasks.splice(index, 0, deletedTask);
            return;
        }

        if (editingTaskId === taskId) {
            resetTaskForm();
        }

        refreshTaskDisplays();
        showToast("Task deleted successfully!");
    }

    // CATEGORY LABEL CREATOR
    function createCategoryBadge(category) {
        const badge = document.createElement("span");

        badge.className = "category-badge";
        badge.textContent = category || "Other";

        return badge;
    }

    // TASK SEARCH, FILTER AND SORT
    function renderManageTasks() {
        manageTaskList.replaceChildren();

        const searchTerm = taskSearch.value.trim().toLowerCase();
        const selectedStatus = taskStatusFilter.value;
        const selectedPriority = taskPriorityFilter.value;
        const selectedCategory = taskCategoryFilter.value;
        const selectedSort = taskSort.value;

        let filteredTasks = tasks.filter(task => {
            const matchesSearch = task.title
                .toLowerCase()
                .includes(searchTerm);

            const matchesStatus =
                selectedStatus === "All" ||
                task.status === selectedStatus;

            const matchesPriority =
                selectedPriority === "All" ||
                task.priority === selectedPriority;

            const matchesCategory =
                selectedCategory === "All" ||
                task.category === selectedCategory;

            return matchesSearch &&
                matchesStatus &&
                matchesPriority &&
                matchesCategory;
        });

        const priorityOrder = {
            High: 1,
            Medium: 2,
            Low: 3
        };

        filteredTasks.sort((a, b) => {
            if (selectedSort === "dateAsc") {
                return a.dueDate.localeCompare(b.dueDate);
            }

            if (selectedSort === "dateDesc") {
                return b.dueDate.localeCompare(a.dueDate);
            }

            if (selectedSort === "priority") {
                return priorityOrder[a.priority] - priorityOrder[b.priority];
            }

            if (selectedSort === "name") {
                return a.title.localeCompare(b.title);
            }

            return 0;
        });

        manageTaskCount.textContent =
            `Showing ${filteredTasks.length} of ${tasks.length} tasks`;

        if (tasks.length === 0) {
            const message = document.createElement("p");

            message.className = "empty-state";
            message.textContent =
                "No tasks added yet. Add your first task above!";

            manageTaskList.appendChild(message);
            return;
        }

        if (filteredTasks.length === 0) {
            const message = document.createElement("p");

            message.className = "empty-state";
            message.textContent =
                "No tasks match your search or filters.";

            manageTaskList.appendChild(message);
            return;
        }

        filteredTasks.forEach(task => {
            const item = document.createElement("div");

            item.className = "managed-task-item";

            if (task.status === "Completed") {
                item.classList.add("completed-task");
            }

            const info = document.createElement("div");
            info.className = "managed-task-info";

            const name = document.createElement("div");
            name.className = "managed-task-name";
            name.textContent = task.title;

            const details = document.createElement("div");
            details.className = "managed-task-details";

            const due = document.createElement("span");
            due.textContent = `Due: ${task.dueDate}`;

           const status = document.createElement("span");

const isOverdue =
    task.status === "Pending" &&
    task.dueDate < dateString(new Date());

status.textContent = isOverdue
    ? "Overdue"
    : task.status;

status.className = "task-status";

if (isOverdue) {
    status.classList.add("overdue-status");
} else if (task.status === "Completed") {
    status.classList.add("completed-status");
} else {
    status.classList.add("pending-status");
}

details.append(due, status);
            info.append(name, details);

            const categoryBadge = createCategoryBadge(task.category);

            const priority = document.createElement("span");
            priority.className = "priority-badge";
            priority.textContent = task.priority;

            if (task.priority === "Medium") {
                priority.classList.add("medium");
            } else if (task.priority === "Low") {
                priority.classList.add("low");
            }

            const actions = document.createElement("div");
            actions.className = "managed-task-actions";

            const completeButton = document.createElement("button");
            completeButton.type = "button";
            completeButton.dataset.action = "toggle";
            completeButton.dataset.id = task.id;

            completeButton.textContent =
                task.status === "Completed" ? "Undo" : "Complete";

            const editButton = document.createElement("button");
            editButton.type = "button";
            editButton.dataset.action = "edit";
            editButton.dataset.id = task.id;
            editButton.textContent = "Edit";

            const deleteButton = document.createElement("button");
            deleteButton.type = "button";
            deleteButton.dataset.action = "delete";
            deleteButton.dataset.id = task.id;
            deleteButton.textContent = "Delete";

            actions.append(
                completeButton,
                editButton,
                deleteButton
            );

            item.append(
                info,
                categoryBadge,
                priority,
                actions
            );

            manageTaskList.appendChild(item);
        });
    }

    // TASK FORM EVENT
    addTaskForm.addEventListener("submit", addOrUpdateTask);
    enableTaskNotifications.addEventListener(
    "click",
    requestTaskNotificationPermission
);  

    // TASK ACTION EVENTS
    manageTaskList.addEventListener("click", event => {
        const button = event.target.closest("button[data-action]");

        if (!button || !manageTaskList.contains(button)) return;

        const taskId = button.dataset.id;
        const action = button.dataset.action;

        if (action === "toggle") {
            toggleTaskStatus(taskId);
        } else if (action === "edit") {
            startTaskEdit(taskId);
        } else if (action === "delete") {
            deleteTask(taskId);
        }
    });

    // SEARCH AND FILTER EVENTS
    taskSearch.addEventListener("input", renderManageTasks);
    taskStatusFilter.addEventListener("change", renderManageTasks);
    taskPriorityFilter.addEventListener("change", renderManageTasks);
    taskCategoryFilter.addEventListener("change", renderManageTasks);
    taskSort.addEventListener("change", renderManageTasks);

    // CLEAR FILTERS
    clearTaskFilters.addEventListener("click", () => {
        taskSearch.value = "";
        taskStatusFilter.value = "All";
        taskPriorityFilter.value = "All";
        taskCategoryFilter.value = "All";
        taskSort.value = "dateAsc";

        renderManageTasks();
        showToast("Task filters cleared!");
    });

    // =====================================
    // MENTAL LOAD SCORE CALCULATION
    // =====================================

    function calculateMentalLoad() {
        let score = 0;
        const factors = [];

        const selected = selectedDate.value;

        const pendingTasks = tasks.filter(task =>
            task.status === "Pending"
        );

        const overdueTasks = pendingTasks.filter(task =>
            task.dueDate < selected
        );

        const highPriorityTasks = pendingTasks.filter(task =>
            task.priority === "High"
        );

        if (overdueTasks.length >= 3) {
            score += 30;

            factors.push({
                label: `${overdueTasks.length} overdue tasks`,
                points: "+30"
            });
        }

        if (highPriorityTasks.length > 0) {
            score += 25;

            factors.push({
                label: "High-priority pending tasks",
                points: "+25"
            });
        }

        if (wellbeing.sleep < 6) {
            score += 20;

            factors.push({
                label: "Less than 6 hours of sleep",
                points: "+20"
            });
        }

        if (wellbeing.mood <= 2) {
            score += 20;

            factors.push({
                label: "Low mood score",
                points: "+20"
            });
        }

        if (wellbeing.energy <= 2) {
            score += 15;

            factors.push({
                label: "Low energy level",
                points: "+15"
            });
        }

        score = Math.min(score, 100);

        return {
            score,
            factors,
            overdueTasks,
            highPriorityTasks
        };
    }

    // RECOMMENDATIONS
    function getRecommendation(score) {
        if (score <= 30) {
            return {
                status: "LOW LOAD",
                icon: "✧",
                title: "You're doing well!",
                message:
                    "Your workload appears manageable. Maintain a healthy routine, take regular breaks and continue tracking your wellbeing."
            };
        }

        if (score <= 60) {
            return {
                status: "MEDIUM LOAD",
                icon: "◉",
                title: "Manageable but be careful.",
                message:
                    "Prioritize high-priority tasks first. Take breaks every 90 minutes and make sure you're getting enough sleep."
            };
        }

        return {
            status: "HIGH LOAD",
            icon: "⚠",
            title: "Your workload needs attention.",
            message:
                "Consider reducing non-essential tasks, breaking assignments into smaller steps and making time for rest. Reach out for support if you feel overwhelmed."
        };
    }

    // DISPLAY SCORE
    function updateScore(score) {
        loadScore.textContent = score;
        scoreMeter.style.width = `${score}%`;

        const recommendation = getRecommendation(score);

        loadStatus.textContent = recommendation.status;
        recommendationTitle.textContent = recommendation.title;
        recommendationText.textContent = recommendation.message;
        recommendationIcon.textContent = recommendation.icon;

        if (score <= 30) {
            loadStatus.style.color = "#65df94";
            loadStatus.style.background = "#163b29";
        } else if (score <= 60) {
            loadStatus.style.color = "#ffbf50";
            loadStatus.style.background = "#382918";
        } else {
            loadStatus.style.color = "#ff8989";
            loadStatus.style.background = "#422020";
        }
    }

    // DISPLAY STRESS FACTORS
    function displayStressFactors(factors) {
        stressFactors.replaceChildren();

        if (factors.length === 0) {
            const message = document.createElement("p");

            message.className = "empty-state";
            message.textContent =
                "No major stress factors detected in this analysis.";

            stressFactors.appendChild(message);
            return;
        }

        factors.forEach(factor => {
            const item = document.createElement("div");
            item.className = "stress-item";

            const label = document.createElement("span");
            label.textContent = factor.label;

            const points = document.createElement("span");
            points.textContent = factor.points;

            item.append(label, points);
            stressFactors.appendChild(item);
        });
    }

    // DISPLAY URGENT TASKS
    function displayUrgentTasks() {
        urgentTasks.replaceChildren();

        const selected = selectedDate.value;

        const pending = tasks.filter(task =>
            task.status === "Pending" &&
            (task.dueDate < selected || task.priority === "High")
        );

        taskCount.textContent = `${pending.length} TASKS`;

        if (pending.length === 0) {
            const message = document.createElement("p");

            message.className = "empty-state";
            message.textContent =
                "No urgent pending tasks. Great work!";

            urgentTasks.appendChild(message);
            return;
        }

        pending.forEach(task => {
            const item = document.createElement("div");
            item.className = "task-item";

            const info = document.createElement("div");
            info.className = "task-info";

            const name = document.createElement("div");
            name.className = "task-name";
            name.textContent = task.title;

            const due = document.createElement("div");
            due.className = "task-due";

            due.textContent = task.dueDate < selected
                ? `Overdue · Due ${task.dueDate}`
                : `Due ${task.dueDate}`;

            const categoryBadge = createCategoryBadge(task.category);

            const priority = document.createElement("span");
            priority.className = "priority-badge";

            if (task.priority === "Medium") {
                priority.classList.add("medium");
            } else if (task.priority === "Low") {
                priority.classList.add("low");
            }

            priority.textContent = task.priority;

            info.append(name, due);

            item.append(
                info,
                categoryBadge,
                priority
            );

            urgentTasks.appendChild(item);
        });
    }

    // DISPLAY WELLBEING
    function displayWellbeing() {
        sleepValue.textContent = `${wellbeing.sleep} hrs`;
        moodValue.textContent = `${wellbeing.mood}/5`;
        studyValue.textContent = `${wellbeing.study} hrs`;
        energyValue.textContent = `${wellbeing.energy}/5`;
    }

    // ANALYZE WORKLOAD
    function analyzeWorkload() {
        if (!selectedDate.value) {
            showToast("Please select a date first.");
            return;
        }

        const result = calculateMentalLoad();

        analyzedResult = {
            date: selectedDate.value,
            score: result.score,
            factors: result.factors,
            wellbeing: { ...wellbeing },
            overdueTasks: result.overdueTasks,
            highPriorityTasks: result.highPriorityTasks
        };

        updateScore(result.score);
        displayStressFactors(result.factors);
        displayUrgentTasks();
        displayWellbeing();
    }

// =====================================
// PRODUCTIVITY PROGRESS DASHBOARD
// =====================================

function updateProductivityDashboard() {

    const total = tasks.length;

    const completed = tasks.filter(task =>
        task.status === "Completed"
    ).length;

    const pending = tasks.filter(task =>
        task.status === "Pending"
    ).length;

    const today = dateString(new Date());

    const overdue = tasks.filter(task =>
        task.status === "Pending" &&
        task.dueDate < today
    ).length;

    const percentage = total === 0
        ? 0
        : Math.round((completed / total) * 100);

    document.getElementById("totalTasksCount").textContent = total;

    document.getElementById("completedTasksCount").textContent = completed;

    document.getElementById("pendingTasksCount").textContent = pending;

    document.getElementById("overdueTasksCount").textContent = overdue;

    document.getElementById("completionPercentage").textContent =
        percentage + "%";

    document.getElementById("completionProgressBar").style.width =
        percentage + "%";

    document.getElementById("completionSummary").textContent =
        `${completed} of ${total} tasks completed`;

    // CATEGORY PROGRESS

    const categories = [
        "Study",
        "Work",
        "Personal",
        "Health",
        "Other"
    ];

    const categoryList =
        document.getElementById("categoryProgressList");

    categoryList.replaceChildren();

    categories.forEach(category => {

        const categoryTasks = tasks.filter(task =>
            task.category === category
        );

        const categoryCompleted = categoryTasks.filter(task =>
            task.status === "Completed"
        ).length;

        const categoryTotal = categoryTasks.length;

        const categoryPercentage = categoryTotal === 0
            ? 0
            : Math.round(
                (categoryCompleted / categoryTotal) * 100
            );

        const item = document.createElement("div");
        item.className = "category-progress-item";

        const info = document.createElement("div");
        info.className = "category-progress-info";

        const name = document.createElement("span");
        name.textContent = category;

        const percentageLabel = document.createElement("span");
        percentageLabel.textContent =
            `${categoryPercentage}% (${categoryCompleted}/${categoryTotal})`;

        info.append(name, percentageLabel);

        const track = document.createElement("div");
        track.className = "category-progress-track";

        const fill = document.createElement("div");
        fill.className = "category-progress-fill";

        fill.style.width = categoryPercentage + "%";

        track.appendChild(fill);

        item.append(info, track);

        categoryList.appendChild(item);
    });
}


    // REFRESH TASK DISPLAYS
   function refreshTaskDisplays() {
    renderManageTasks();
    analyzeWorkload();
    renderCalendar();
    updateProductivityDashboard();
    checkTaskReminders();
}
    analyzeBtn.addEventListener("click", () => {
        analyzeWorkload();
        showToast("Mental load analysis completed!");
    });

    // CHANGE SELECTED DATE
    selectedDate.addEventListener("change", () => {

        wellbeing = loadWellbeingForDate(selectedDate.value);

        // Synchronize calendar with selected date.
        const parsedDate = new Date(
            `${selectedDate.value}T12:00:00`
        );

        if (!Number.isNaN(parsedDate.getTime())) {
            calendarViewDate = new Date(
                parsedDate.getFullYear(),
                parsedDate.getMonth(),
                1
            );
        }

        displayWellbeing();
        analyzeWorkload();
        drawMoodChart();
        renderCalendar();
    });

    // =====================================
    // DAILY CHECK-IN MODAL
    // =====================================

    function openModal() {
        document.getElementById("sleepInput").value = wellbeing.sleep;
        document.getElementById("moodInput").value = wellbeing.mood;
        document.getElementById("studyInput").value = wellbeing.study;
        document.getElementById("energyInput").value = wellbeing.energy;

        modal.hidden = false;
    }

    function closeModal() {
        modal.hidden = true;
    }

    checkInBtn.addEventListener("click", openModal);
    closeModalBtn.addEventListener("click", closeModal);

    modal.addEventListener("click", event => {
        if (event.target === modal) {
            closeModal();
        }
    });

    document.addEventListener("keydown", event => {
        if (event.key === "Escape" && !modal.hidden) {
            closeModal();
        }
    });

    // SAVE DAILY CHECK-IN
    checkInForm.addEventListener("submit", event => {
        event.preventDefault();

        const checkInDate = selectedDate.value;

        if (!checkInDate) {
            showToast("Please select a date first.");
            return;
        }

        const newWellbeing = {
            sleep: Number(document.getElementById("sleepInput").value),
            mood: Number(document.getElementById("moodInput").value),
            study: Number(document.getElementById("studyInput").value),
            energy: Number(document.getElementById("energyInput").value)
        };

        if (
            !Number.isFinite(newWellbeing.sleep) ||
            !Number.isFinite(newWellbeing.mood) ||
            !Number.isFinite(newWellbeing.study) ||
            !Number.isFinite(newWellbeing.energy) ||
            newWellbeing.sleep < 0 ||
            newWellbeing.sleep > 24 ||
            newWellbeing.study < 0 ||
            newWellbeing.study > 24 ||
            newWellbeing.mood < 1 ||
            newWellbeing.mood > 5 ||
            newWellbeing.energy < 1 ||
            newWellbeing.energy > 5
        ) {
            showToast("Please enter valid wellbeing values.");
            return;
        }

        const previousEntry = wellbeingHistory[checkInDate];

        wellbeingHistory[checkInDate] = { ...newWellbeing };

        if (!saveWellbeingHistory()) {
            if (previousEntry) {
                wellbeingHistory[checkInDate] = previousEntry;
            } else {
                delete wellbeingHistory[checkInDate];
            }

            return;
        }

        wellbeing = { ...newWellbeing };

        closeModal();
        displayWellbeing();
        analyzeWorkload();
        drawMoodChart();

        showToast("Daily check-in saved successfully!");
    });

    // =====================================
    // WEEKLY MOOD CHART
    // =====================================

    function drawMoodChart() {
        const canvas = document.getElementById("moodChart");

        if (!canvas) return;

        const rect = canvas.getBoundingClientRect();

        if (rect.width === 0 || rect.height === 0) return;

        const dpr = window.devicePixelRatio || 1;

        canvas.width = Math.round(rect.width * dpr);
        canvas.height = Math.round(rect.height * dpr);

        const ctx = canvas.getContext("2d");

        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

        const width = rect.width;
        const height = rect.height;

        const left = 28;
        const right = width - 12;
        const top = 12;
        const bottom = height - 28;

        const chartWidth = right - left;
        const chartHeight = bottom - top;

        ctx.clearRect(0, 0, width, height);

        const endDate = new Date(`${selectedDate.value}T12:00:00`);

        const weekData = [];

        for (let i = 6; i >= 0; i--) {
            const date = new Date(endDate);
            date.setDate(date.getDate() - i);

            const key = dateString(date);
            const savedEntry = wellbeingHistory[key];

            weekData.push({
                date: key,
                day: date.toLocaleDateString("en-US", {
                    weekday: "short"
                }),
                mood: savedEntry && Number.isFinite(Number(savedEntry.mood))
                    ? Number(savedEntry.mood)
                    : null
            });
        }

        // DRAW GRID
        ctx.font = "10px Inter, Arial";
        ctx.fillStyle = "#79738d";
        ctx.textAlign = "right";

        for (let value = 1; value <= 5; value++) {
            const y = bottom - ((value - 1) / 4) * chartHeight;

            ctx.beginPath();
            ctx.strokeStyle = "#302b43";
            ctx.lineWidth = 1;
            ctx.setLineDash([3, 5]);

            ctx.moveTo(left, y);
            ctx.lineTo(right, y);
            ctx.stroke();

            ctx.setLineDash([]);
            ctx.fillText(value, left - 9, y + 3);
        }

        const points = weekData.map((entry, index) => {
            const x = left + (index / 6) * chartWidth;

            const y = entry.mood === null
                ? null
                : bottom - ((entry.mood - 1) / 4) * chartHeight;

            return { x, y, entry };
        });

        const savedPoints = points.filter(point => point.y !== null);

        if (savedPoints.length === 0) {
            ctx.fillStyle = "#918ba4";
            ctx.textAlign = "center";
            ctx.font = "12px Inter, Arial";

            ctx.fillText(
                "No check-in history available yet",
                width / 2,
                height / 2
            );

        } else {
            ctx.beginPath();

            savedPoints.forEach((point, index) => {
                if (index === 0) {
                    ctx.moveTo(point.x, point.y);
                } else {
                    ctx.lineTo(point.x, point.y);
                }
            });

            ctx.strokeStyle = "#a58aff";
            ctx.lineWidth = 2.5;
            ctx.lineJoin = "round";
            ctx.stroke();

            savedPoints.forEach(point => {
                ctx.beginPath();
                ctx.arc(point.x, point.y, 4, 0, Math.PI * 2);

                ctx.fillStyle = "#c4aaff";
                ctx.fill();

                ctx.strokeStyle = "#211b38";
                ctx.lineWidth = 2;
                ctx.stroke();
            });
        }

        // DAY LABELS
        ctx.fillStyle = "#918ba4";
        ctx.textAlign = "center";
        ctx.font = "10px Inter, Arial";

        points.forEach(point => {
            ctx.fillText(point.entry.day, point.x, height - 8);
        });
    }

    // =====================================
    // EXPORT REPORT
    // =====================================

    function exportReport() {
        if (!analyzedResult) {
            showToast("Please analyze your workload first.");
            return;
        }

        const result = analyzedResult;

        const rows = [
            ["Mental Load Monitor Report"],
            ["Date", result.date],
            ["Mental Load Score", result.score],
            ["Classification", getRecommendation(result.score).status],
            [],
            ["Wellbeing"],
            ["Sleep hours", result.wellbeing.sleep],
            ["Mood score", result.wellbeing.mood],
            ["Study hours", result.wellbeing.study],
            ["Energy level", result.wellbeing.energy],
            [],
            ["Stress Factors"],
            ["Factor", "Points"],
            ...result.factors.map(factor => [
                factor.label,
                factor.points
            ]),
            [],
            ["Urgent Pending Tasks"],
            ["Task", "Due Date", "Priority", "Category", "Status"],
            ...tasks
                .filter(task =>
                    task.status === "Pending" &&
                    (task.dueDate < result.date ||
                     task.priority === "High")
                )
                .map(task => [
                    task.title,
                    task.dueDate,
                    task.priority,
                    task.category || "Other",
                    task.status
                ]),
            [],
            ["All Tasks"],
            ["Task", "Due Date", "Priority", "Category", "Status"],
            ...tasks.map(task => [
                task.title,
                task.dueDate,
                task.priority,
                task.category || "Other",
                task.status
            ])
        ];

        const csv = rows.map(row =>
            row.map(value => {
                const safeValue = String(value ?? "");
                return `"${safeValue.replace(/"/g, '""')}"`;
            }).join(",")
        ).join("\n");

        const blob = new Blob(
            ["\uFEFF" + csv],
            { type: "text/csv;charset=utf-8;" }
        );

        const url = URL.createObjectURL(blob);
        const link = document.createElement("a");

        link.href = url;
        link.download = `mental-load-report-${result.date}.csv`;

        document.body.appendChild(link);
        link.click();
        link.remove();

        URL.revokeObjectURL(url);

        showToast("Report exported successfully!");
    }

    exportBtn.addEventListener("click", exportReport);

    // =====================================
    // INITIALIZE DASHBOARD
    // =====================================

    createParticles();

    renderManageTasks();
    updateProductivityDashboard();
    displayWellbeing();
    analyzeWorkload();
    drawMoodChart();

    // INITIALIZE CALENDAR
    renderCalendar();

    // REDRAW CHART ON RESIZE
    let resizeTimer;

    window.addEventListener("resize", () => {
        clearTimeout(resizeTimer);
        resizeTimer = setTimeout(drawMoodChart, 150);
    });

});
