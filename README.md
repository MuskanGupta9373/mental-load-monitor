# 🧠 Mental Load Monitor

**A student productivity and wellbeing dashboard designed to help students organize their workload, manage tasks, and track daily wellbeing.**

🌐 **Live Website:** [Mental Load Monitor](https://muskangupta9373.github.io/mental-load-monitor/)

---

## ✨ Overview

Mental Load Monitor is a web-based student productivity and wellbeing application. It combines task management, an interactive calendar, daily wellbeing check-ins, and mental load analysis in one dashboard.

It helps students organize their academic and personal responsibilities while monitoring their daily routines.

## 🚀 Features

- **Mental Load Analysis:** Calculates a workload score based on pending tasks, deadlines, priorities, and wellbeing indicators.
- **Personalized Recommendations:** Displays recommendations based on the calculated mental load.
- **Task Manager:** Add, edit, complete, undo, and delete tasks.
- **Task Categories:** Organize tasks into Study, Work, Personal, Health, and Other.
- **Search and Filters:** Search tasks and filter by status, priority, and category.
- **Task Sorting:** Sort tasks by deadline, priority, or name.
- **Recurring Tasks:** Schedule daily, weekly, and monthly recurring tasks.
- **Interactive Calendar:** View deadlines, manage events, and reschedule tasks.
- **Daily Wellbeing Check-in:** Track sleep, mood, study hours, and energy levels.
- **Weekly Mood Trend:** Visualize mood history using a chart.
- **Task Reminders:** Receive browser notifications for upcoming and overdue tasks.
- **Productivity Overview:** Monitor task completion, pending tasks, overdue tasks, and category-wise progress.
- **CSV Report Export:** Export workload analysis and task information.

## 🛠️ Technologies Used

| Technology | Purpose |
|---|---|
| HTML5 | Website structure |
| CSS3 | Styling and responsive design |
| JavaScript | Application logic and interactivity |
| Node.js | Local development environment |
| Express.js | Local web server |
| LocalStorage | Browser-based data persistence |
| Canvas API | Weekly mood chart |
| GitHub Pages | Website hosting |

## 💾 Data Storage

The application uses browser LocalStorage to save tasks, calendar events, and wellbeing records.

- Data remains available after refreshing the browser.
- Each browser stores its own data separately.
- Data is not automatically synchronized across devices or users.
- Sample tasks are included to demonstrate the application's features.

## 📁 Project Structure

```text
mental-load-monitor/
│
├── Public/
│   ├── index.html
│   ├── style.css
│   └── script.js
│
├── server.js
├── package.json
├── package-lock.json
├── .gitignore
└── README.md
```

## ⚙️ Run Locally

### Prerequisites

- Node.js
- npm
- Git

### Installation

**1. Clone the repository**

```bash
git clone https://github.com/MuskanGupta9373/mental-load-monitor.git
```

**2.