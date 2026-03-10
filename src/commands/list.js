import { STATUS } from "../constants.js";
import { readJson, validate } from "../utils.js"

export const list = async (status) => {
    try {
        validate(status, "Status", "string", false);

        const data = await readJson();
        let filter = data.tasks;

        if (status) {
            if (!STATUS.includes(status)) {
                throw new Error(`Invalid status with mark: ${mark}. Use only: ${STATUS.join(", ")}`);
            }

            filter = data.tasks.filter(task => task.status === status);

            if (filter.length <= 0) {
                throw new Error(`Can't list any task with status: ${status}`);
            }
        }

        if (filter.length <= 0) {
            throw new Error("Can't list any task. Please add first");
        }

        console.log("#ID, DESCRIPTION, STATUS, CREATED AT, UPDATED AT");
        for (const task of filter) {
            console.log(`#${task.id}, ${task.description}, ${task.status}, ${task.createdAt}, ${task.updatedAt}`);
        }
    } catch (error) {
        throw error;       
    }
}