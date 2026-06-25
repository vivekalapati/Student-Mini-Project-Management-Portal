# 🎓 Student Mini Project Management Portal

A full-stack task management web application built for students to create, track, and manage mini project tasks — with a modern UI, dark mode, REST API, and automatic in-memory database fallback.

---

## 📸 Features

| Feature | Description |
|---|---|
| ✅ Task CRUD | Create, view, edit, and delete tasks |
| 📊 Dashboard Stats | Live counters — Total, Pending, In Progress, Completed |
| 🔍 Search | Search tasks by title or description (debounced) |
| 🔽 Filter | Filter tasks by status (All / Pending / In Progress / Completed) |
| ↕️ Sort | Sort by Created Date — Newest First or Oldest First |
| 🌗 Dark Mode | Toggle dark/light mode, persisted via localStorage |
| 📱 Responsive UI | Works on mobile, tablet, and desktop |
| 🔔 Toast Notifications | Success and error toasts on every action |
| 🗑️ Confirm Modal | Confirmation dialog before deleting a task |
| ⏳ Loading Skeletons | Animated skeleton cards while fetching data |
| 📭 Empty State | Friendly screen when no tasks exist or no results found |
| 🛡️ Validation | Client-side + server-side validation with error messages |
| ⚠️ Error Handling | Centralised Axios interceptor + Express error middleware |
| 🗃️ DB Flexibility | MongoDB / MySQL / PostgreSQL — auto falls back to in-memory |

---

## 🗂️ Project Structure

```
student mini project portal/
├── backend/                  # Express REST API
│   ├── db/
│   │   ├── index.js          # DB selector with auto-fallback
│   │   ├── inMemoryDb.js     # In-memory store (default, no setup needed)
│   │   ├── mongoDb.js        # MongoDB via Mongoose
│   │   └── sqlDb.js          # MySQL / PostgreSQL via Sequelize
│   ├── middleware/
│   │   ├── errorHandler.js   # Centralised error handler
│   │   └── validate.js       # express-validator middleware
│   ├── routes/
│   │   └── tasks.js          # All task routes + validation rules
│   ├── .env                  # Environment config
│   ├── package.json
│   └── server.js             # App entry point
│
└── frontend/                 # React + Vite + Tailwind
    ├── src/
    │   ├── api/
    │   │   └── taskApi.js    # Axios instance + API helpers
    │   ├── components/
    │   │   ├── Navbar.jsx        # Top nav with dark mode toggle
    │   │   ├── StatsBar.jsx      # 4 stat cards
    │   │   ├── FilterBar.jsx     # Search, filter, sort, add button
    │   │   ├── TaskGrid.jsx      # Grid layout orchestrator
    │   │   ├── TaskCard.jsx      # Individual task card
    │   │   ├── TaskModal.jsx     # Create / edit modal form
    │   │   ├── ConfirmModal.jsx  # Delete confirmation dialog
    │   │   ├── LoadingGrid.jsx   # Skeleton loading cards
    │   │   └── EmptyState.jsx    # Empty / no-results screen
    │   ├── context/
    │   │   └── ThemeContext.jsx  # Dark mode context + localStorage
    │   ├── hooks/
    │   │   └── useTasks.js       # All task state + API calls
    │   ├── App.jsx
    │   ├── main.jsx
    │   └── index.css             # Tailwind base + custom classes
    ├── tailwind.config.js
    ├── postcss.config.js
    ├── vite.config.js            # Dev proxy → backend :5000
    └── package.json
```

---

## 🚀 Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) v18 or higher
- npm v9 or higher

No database setup is required — the app runs with an **in-memory database by default**.

---

### 1. Install Dependencies

Open two terminals from the project root.

**Terminal 1 — Backend:**
```bash
cd backend
npm install
```

**Terminal 2 — Frontend:**
```bash
cd frontend
npm install
```

---

### 2. Run the App

**Terminal 1 — Start backend (port 5000):**
```bash
cd backend
node server.js
```

**Terminal 2 — Start frontend (port 3000):**
```bash
cd frontend
npm run dev
```

Then open **http://localhost:3000** in your browser.

---

## 🌐 API Reference

Base URL: `http://localhost:5000/api`

| Method | Endpoint | Description |
|---|---|---|
| GET | `/health` | Health check |
| GET | `/tasks` | List all tasks (supports `?search=`, `?status=`, `?sort=`) |
| GET | `/tasks/stats` | Dashboard statistics |
| GET | `/tasks/:id` | Get a single task |
| POST | `/tasks` | Create a new task |
| PUT | `/tasks/:id` | Update a task |
| PATCH | `/tasks/:id/status` | Update task status only |
| DELETE | `/tasks/:id` | Delete a task |

### Query Parameters for `GET /tasks`

| Param | Values | Description |
|---|---|---|
| `search` | any string | Filter by title or description |
| `status` | `all` \| `pending` \| `in-progress` \| `completed` | Filter by status |
| `sort` | `newest` \| `oldest` | Sort by created date |

### Task Object

```json
{
  "id": "uuid",
  "title": "Implement login page",
  "description": "Build JWT-based login with refresh tokens",
  "status": "in-progress",
  "priority": "high",
  "dueDate": "2026-07-01T00:00:00.000Z",
  "assignedTo": "Alice",
  "createdAt": "2026-06-25T05:00:00.000Z",
  "updatedAt": "2026-06-25T06:00:00.000Z"
}
```

---

## 🗃️ Database Configuration

Edit `backend/.env` to switch databases.

### Use In-Memory (default — no setup needed)
```env
DB_TYPE=memory
```

### Use MongoDB
```env
DB_TYPE=mongodb
MONGODB_URI=mongodb://localhost:27017/student_portal
```

### Use MySQL
```env
DB_TYPE=mysql
MYSQL_HOST=localhost
MYSQL_PORT=3306
MYSQL_USER=root
MYSQL_PASSWORD=yourpassword
MYSQL_DATABASE=student_portal
```

### Use PostgreSQL
```env
DB_TYPE=postgres
PG_HOST=localhost
PG_PORT=5432
PG_USER=postgres
PG_PASSWORD=yourpassword
PG_DATABASE=student_portal
```

> If the configured database is unreachable, the app **automatically falls back** to the in-memory store and logs a warning — so it never crashes on startup.

---

## 🛠️ Tech Stack

### Backend
| Package | Purpose |
|---|---|
| Express | HTTP server and routing |
| express-validator | Server-side request validation |
| Mongoose | MongoDB ODM |
| Sequelize | MySQL / PostgreSQL ORM |
| cors | Cross-origin request handling |
| dotenv | Environment variable loading |
| uuid | Unique ID generation for in-memory DB |

### Frontend
| Package | Purpose |
|---|---|
| React 19 | UI framework |
| Vite 8 | Build tool and dev server |
| Tailwind CSS 3 | Utility-first styling |
| Axios | HTTP client with interceptors |
| react-hot-toast | Toast notifications |
| lucide-react | Icon library |

---

## 🎨 UI Highlights

- **Inter font** for clean, modern typography
- **Tailwind dark mode** via `class` strategy — toggled and persisted in `localStorage`
- **Animated cards** with `fade-in` and `slide-up` keyframes
- **Skeleton loaders** that match the exact card layout
- **Inline status change** — click the status badge on any card to update instantly
- **Overdue detection** — due dates in the past turn red on non-completed tasks
- **Responsive grid** — 1 column on mobile, 2 on tablet, 3 on desktop

---

## 📁 Available Scripts

### Backend
```bash
node server.js       # Start production server
npx nodemon server.js  # Start with auto-reload (dev)
```

### Frontend
```bash
npm run dev      # Start dev server at http://localhost:3000
npm run build    # Build for production (outputs to dist/)
npm run preview  # Preview production build locally
```

---

## 🔒 Validation Rules

### Task Fields

| Field | Rules |
|---|---|
| `title` | Required, max 150 characters |
| `description` | Optional, max 1000 characters |
| `status` | One of: `pending`, `in-progress`, `completed` |
| `priority` | One of: `low`, `medium`, `high` |
| `dueDate` | Optional, must be valid ISO 8601 date |
| `assignedTo` | Optional, max 100 characters |

Validation runs on **both client and server**. The client shows inline errors before the request is sent; the server returns `422 Unprocessable Entity` with a detailed error array if anything slips through.

---

## 👨‍💻 Author

Built as a **Student Mini Project Portal** — demonstrating full-stack development with React, Node.js, and modern tooling.
