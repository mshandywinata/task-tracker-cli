import path from 'path';

export const FLAGS = {
    ID: ["-i", "--id"],
    DESCRIPTION: ["-d", "--description"],
    STATUS: ["-s", "--status"],
};

export const STATUS = ["todo", "in-progress", "done"];

export const COMMANDS = ["add", "update", "delete", "mark-in-progress", "mark-done", "list"];
export const FILENAME = path.join(process.cwd(), "task.json");