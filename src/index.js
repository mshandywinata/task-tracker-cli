#!/usr/bin/env node
import { COMMANDS, FLAGS, STATUS } from "./constants.js";
import { getArg, getFlag, showHelp } from "./utils.js";
import { add } from "./commands/add.js";
import { remove } from "./commands/delete.js";
import { mark } from "./commands/mark.js";
import { list } from "./commands/list.js";

const args = process.argv.slice(2);

const main = async () => {
    const command = args[0];

    if (!command || !COMMANDS.includes(command)) {
        console.log(`Invalid command. Available commands: ${COMMANDS.join(", ")}`);
        showHelp();
        process.exit(1);
    }

    switch (command) {
        case "add":
            try {
                const description = getFlag(FLAGS.DESCRIPTION);

                if (!description) {
                    throw new Error("Usage: add --description <text>");
                }

                try {
                    await add(description);
                } catch (error) {
                    console.log(error.message);
                }
            } catch (error) {
                console.log(error.message);
            }
            break;
        case "delete":
            try {
                const id = getFlag(FLAGS.ID);

                if (!id) {
                    throw new Error("Usage: delete --id <number>");
                }

                try {
                    await remove(id);
                } catch (error) {
                    console.log(error.message);
                }
            } catch (error) {
                console.log(error.message);
            }
            break;
        case "mark-in-progress":
            try {
                const id = getFlag(FLAGS.ID);

                if (!id) {
                    throw new Error("Usage: mark-in-progress --id <number>");
                }

                try {
                    // STATUS[1] === "in-progress"
                    await mark(id, STATUS[1]);
                } catch (error) {
                    console.log(error.message);
                }
            } catch (error) {
                console.log(error.message);
            }
            break;
        case "mark-done":
            try {
                const id = getFlag(FLAGS.ID);

                if (!id) {
                    throw new Error("Usage: mark-done --id <number>");
                }

                try {
                    // STATUS[2] === "done"
                    await mark(id, STATUS[2]);
                } catch (error) {
                    console.log(error.message);
                }
            } catch (error) {
                console.log(error.message);
            }
            break;
        case "list":
            // using getArg to catch the positional argument
            const status = getArg(STATUS);

            try {
                await list(status);
            } catch (error) {
                console.log(error.message);
            }
        default:
            break;
    }
}

main();