import { promises as fs } from 'fs';
import { FILENAME } from './constants.js';

export const validate = (value, fieldName, type, required = true) => {
    if (required && (value === undefined || value === null || value === "")) {
        throw new Error(`${fieldName} is required`);
    }

    if (!required && (value === undefined || value === null || value === "")) {
        return true;
    }

    if (type === 'string') {
        if (typeof value !== 'string') {
            throw new Error(`${fieldName} must be a string`);
        }
        if (value.trim() === "") {
            throw new Error(`${fieldName} cannot be empty`);
        }
    }

    if (type === 'number') {
        const num = Number(value);
        if (isNaN(num)) {
            throw new Error(`${fieldName} must be a valid number`);
        }
        if (num <= 0) {
            throw new Error(`${fieldName} must be a positive number`);
        }
    }

    if (type === 'integer') {
        const num = parseInt(value, 10);
        if (isNaN(num) || num.toString() !== value.toString()) {
            throw new Error(`${fieldName} must be an integer`);
        }
        if (num <= 0) {
            throw new Error(`${fieldName} must be a positive integer`);
        }
    }

    return true;
};

export const getFlag = (names, argv = process.argv.slice(2)) => {
    for (const n of names) {
        const i = argv.indexOf(n);
        if (i !== -1) {
            const val = argv[i + 1];
            if (!val || String(val).startsWith('-')) return undefined;
            return val;
        }
    }
    return undefined;
};

export const getArg = (names, argv = process.argv.slice(2)) => {
    for (const n of names) {
        const i = argv.indexOf(n);
        if (i !== -1) return argv[i];
    }
    return undefined;
}

export const getFormattedDate = () => {
    const d = new Date();
    const year = d.getFullYear();
    const month = String(d.getMonth() + 1).padStart(2, "0");
    const date = String(d.getDate()).padStart(2, "0");

    return `${year}-${month}-${date}`;
};

export const initJson = async () => {
    try {
        await fs.access(FILENAME);
    } catch (error) {
        const data = { lastId: 0, tasks: [] };
        const dataJson = JSON.stringify(data, null, 2);

        try {
            await fs.writeFile(FILENAME, dataJson, { flag: "wx" });
        } catch (error) {
            if (error.code !== "EEXIST") {
                throw error;

            }
        }
    }
};

export const readJson = async () => {
    await initJson();
    const data = await fs.readFile(FILENAME, "utf-8");
    return JSON.parse(data);
};

export const writeJson = async (data) => {
    const dataJson = JSON.stringify(data, null, 2);
    await fs.writeFile(FILENAME, dataJson);
};

export const getId = async () => {
    const data = await readJson();
    const next = (data.lastId || 0) + 1;

    data.lastId = next;
    await writeJson(data);
    return next;
};

export const showHelp = () => {
    console.log(`
Task Tracker CLI - Manage your tasks efficiently

Usage:
  task <command> [options]

Commands:
  add               Add a new task
  list              List all tasks
  update            Update an existing task
  mark-in-progress  Mark an existing task as in-progress
  mark-done         Mark an existing task as done
  delete            Delete an task
  help              Show this help message

Options:
  --description    Description of the task (for add/update)
  --id             Task ID (for update/delete)
  type             Status type of the task (for list)

Examples:
  task add --description "Washing Clothes"
  task list
  task list todo
  task list in-progress
  task list done
  task mark-in-progress --id 1
  task mark-done --id 1
  task update --id 1 --description "Clean Up My Room"
  task delete --id 1
  task help
`);
};