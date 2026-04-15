================================================================================
  TO-DO APP — README
================================================================================

OVERVIEW
--------
A simple full-stack to-do list application built with Next.js 16 (App Router),
React 19, TypeScript, and Tailwind CSS 4. Tasks are stored in-memory on the
server (no database — data resets on server restart).


--------------------------------------------------------------------------------
TECH STACK
--------------------------------------------------------------------------------

  Framework:   Next.js 16 (App Router)
  Language:    TypeScript 5
  UI Library:  React 19
  Styling:     Tailwind CSS 4
  IDs:         uuid v11
  Runtime:     Node.js (via Next.js dev/prod server)


--------------------------------------------------------------------------------
PROJECT STRUCTURE
--------------------------------------------------------------------------------

  /
  ├── src/
  │   ├── app/
  │   │   ├── api/
  │   │   │   └── tasks/
  │   │   │       ├── route.ts          -- GET /api/tasks, POST /api/tasks
  │   │   │       └── [id]/
  │   │   │           └── route.ts      -- GET/PUT/DELETE /api/tasks/:id
  │   │   ├── globals.css               -- Global styles (Tailwind imports)
  │   │   ├── layout.tsx                -- Root HTML layout
  │   │   └── page.tsx                  -- Home page (renders TaskList)
  │   ├── components/
  │   │   ├── TaskList.tsx              -- Main list container, state management,
  │   │   │                                filter tabs, fetch logic (client)
  │   │   ├── TaskItem.tsx              -- Individual task row with toggle/edit/
  │   │   │                                delete actions (client)
  │   │   └── TaskForm.tsx              -- Reusable add/edit form (client)
  │   └── lib/
  │       └── store.ts                  -- In-memory task store + CRUD helpers
  ├── next.config.ts
  ├── tsconfig.json
  ├── postcss.config.mjs
  └── package.json


--------------------------------------------------------------------------------
DATA MODEL
--------------------------------------------------------------------------------

  Task {
    id          string    -- UUID v4, auto-generated
    title       string    -- Required
    description string?   -- Optional
    completed   boolean   -- Default: false
    createdAt   string    -- ISO 8601 timestamp
    updatedAt   string    -- ISO 8601 timestamp, updated on every PUT
  }


--------------------------------------------------------------------------------
API REFERENCE
--------------------------------------------------------------------------------

  Base path: /api/tasks
  All request/response bodies are JSON.
  Content-Type: application/json

  ---- GET /api/tasks ----
  Returns all tasks.

  Response 200:
    [ { id, title, description?, completed, createdAt, updatedAt }, ... ]

  ---- POST /api/tasks ----
  Creates a new task.

  Request body:
    { "title": "string (required)", "description": "string (optional)" }

  Response 201:
    { id, title, description?, completed, createdAt, updatedAt }

  Response 400 (missing/empty title):
    { "error": "Title is required" }

  ---- GET /api/tasks/:id ----
  Returns a single task by ID.

  Response 200:
    { id, title, description?, completed, createdAt, updatedAt }

  Response 404:
    { "error": "Not found" }

  ---- PUT /api/tasks/:id ----
  Updates one or more fields of a task. Send only the fields to change.

  Request body (all fields optional):
    {
      "title":       "string",
      "description": "string",
      "completed":   true | false
    }

  Response 200:
    { id, title, description?, completed, createdAt, updatedAt }

  Response 404:
    { "error": "Not found" }

  ---- DELETE /api/tasks/:id ----
  Deletes a task.

  Response 204: (no body)

  Response 404:
    { "error": "Not found" }


--------------------------------------------------------------------------------
COMPONENTS
--------------------------------------------------------------------------------

  TaskList   (src/components/TaskList.tsx)
    - Fetches all tasks from GET /api/tasks on mount
    - Manages local task state and passes handlers down to children
    - Filter tabs: All / Active / Completed
    - Shows remaining active task count
    - "Clear completed" button removes all completed tasks via DELETE

  TaskItem   (src/components/TaskItem.tsx)
    - Displays a single task with title and optional description
    - Checkbox toggles completed state via PUT
    - Edit button switches to inline TaskForm for editing
    - Delete button calls DELETE endpoint; shows disabled state while pending

  TaskForm   (src/components/TaskForm.tsx)
    - Reusable form used for both creating and editing tasks
    - Props: initial (Task), onSubmit, onCancel, submitLabel
    - Clears fields after successful create; preserves values when editing
    - Submit disabled while loading or if title is empty


--------------------------------------------------------------------------------
STORE (src/lib/store.ts)
--------------------------------------------------------------------------------

  In-memory array — data does NOT persist across server restarts.
  Seeded with 3 sample tasks on startup.

  Exported functions:
    getTasks()                          -> Task[]
    getTask(id)                         -> Task | undefined
    createTask({ title, description })  -> Task
    updateTask(id, { title?, description?, completed? }) -> Task | null
    deleteTask(id)                      -> boolean


--------------------------------------------------------------------------------
GETTING STARTED
--------------------------------------------------------------------------------

  Install dependencies:
    npm install

  Run development server:
    npm run dev
    -> http://localhost:3000

  Build for production:
    npm run build
    npm start

  Lint:
    npm run lint


--------------------------------------------------------------------------------
NOTES
--------------------------------------------------------------------------------

  - No database is connected. All data lives in the Node.js process memory.
    Restarting the dev server resets all tasks to the 3 seed items.
  - To add persistence, replace src/lib/store.ts with a database adapter
    (e.g., Postgres via Prisma/Drizzle, or a file-based store).
  - All components under src/components/ are React Client Components
    ("use client") because they use useState/useEffect.

================================================================================
