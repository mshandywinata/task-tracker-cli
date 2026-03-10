# Task Tracker CLI

A command-line interface (CLI) tool to manage your tasks efficiently. Create, track, update, and delete tasks with ease — all from your terminal.

> A simple and powerful task management solution for the command line [roadmap.sh - Task Tracker](https://roadmap.sh/projects/task-tracker).

## Features

- Add new tasks with description and status
- List all tasks with their current status
- Update existing task descriptions
- Delete completed or unwanted tasks
- Mark tasks as todo, in-progress, or done
- Robust error handling for file operations and invalid input
- Built-in help with `help` command

## Prerequisites

- [Node.js](https://nodejs.org/) v14 or higher

## Installation

```bash
# Clone the repository
git clone https://github.com/<your-username>/task-tracker-cli.git
cd task-tracker-cli

# Install globally (to use the `task` command)
npm install -g .
```

### Run with global installation

```bash
task <command> [options]
```

### Run without global installation

```bash
node src/index.js <command> [options]
```

## Usage

```bash
node src/index.js <command> [options]
```

### Commands

| Command | Description |
| ------- | ----------- |
| `add` | Add a new task |
| `list` | List all tasks (optionally filter by status) |
| `mark-in-progress` | Mark a task as in-progress |
| `mark-done` | Mark a task as done |
| `delete` | Delete a task |
| `help` | Show help message |

### Options

| Flag | Description | Used With |
| ---- | ----------- | --------- |
| `--description <text>` | Task description | `add` |
| `--id <number>` | Task ID | `delete`, `mark-in-progress`, `mark-done` |

### Examples

Using the global `task` command (after `npm install -g .`):

```bash
# Add a new task
task add --description "Buy groceries"

# List all tasks
task list

# List tasks with a specific status
task list todo
task list in-progress
task list done

# Mark task as in-progress
task mark-in-progress --id 1

# Mark task as done
task mark-done --id 1

# Delete a task
task delete --id 1

# Show help
task help
```

Alternatively, run without global installation:

```bash
# Add a new task
node src/index.js add --description "Buy groceries"

# List all tasks
node src/index.js list

# Mark task as done
node src/index.js mark-done --id 1

# Delete a task
node src/index.js delete --id 1
```

### Sample Output

```text
List Output:
ID | Description | Status | Created | Updated
1  | Buy groceries | todo | 2026-03-10 | 2026-03-10
2  | Complete project | in-progress | 2026-03-10 | 2026-03-10
3  | Review PR | done | 2026-03-09 | 2026-03-10
```

## Project Structure

```text
task-tracker-cli/
├── package.json
├── README.md
└── src/
    ├── index.js              # CLI entry point & command routing
    ├── constants.js          # Configuration constants
    ├── utils.js              # Utility functions
    ├── task.json             # Task data storage (JSON)
    └── commands/
        ├── add.js            # Add task command
        ├── list.js           # List tasks command
        ├── delete.js         # Delete task command
        └── mark.js           # Mark task status command
```

## How It Works

1. **Command Parsing** — `src/index.js` parses CLI arguments and routes to appropriate commands with validation.
2. **JSON Storage** — `src/task.json` stores all tasks in JSON format with task objects containing id, description, status, createdAt, and updatedAt.
3. **Task Management** — Command files in `src/commands/` handle adding, listing, deleting, and marking tasks.
4. **Utility Functions** — `src/utils.js` provides helper functions for file I/O, date formatting, and data management.

## Error Handling

The tool handles the following scenarios gracefully:

| Scenario | Behavior |
| -------- | -------- |
| Missing required flags | Shows usage error with required flags |
| Invalid task ID | Displays "Can't find entry with id" message |
| File not found | Creates task.json automatically |
| Invalid status | Shows error for invalid task status |

## Data Format

Tasks are stored in JSON format (`src/task.json`):

```json
{
  "lastId": 3,
  "tasks": [
    {
      "id": 1,
      "description": "Buy groceries",
      "status": "todo",
      "createdAt": "2026-03-10",
      "updatedAt": "2026-03-10"
    },
    {
      "id": 2,
      "description": "Complete project",
      "status": "in-progress",
      "createdAt": "2026-03-10",
      "updatedAt": "2026-03-10"
    }
  ]
}
```

**Fields:**

- `id` — Unique identifier (auto-incremented)
- `description` — Task description
- `status` — Task status (todo, in-progress, done)
- `createdAt` — Creation date (YYYY-MM-DD format)
- `updatedAt` — Last update date (YYYY-MM-DD format)

## License

MIT
