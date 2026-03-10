import { STATUS } from "../constants.js";
import { getFormattedDate, readJson, validate, writeJson } from "../utils.js";

export const mark = async (id, mark) => {
    try {
        validate(id, "Id", "integer");
        validate(mark, "Mark", "string");

        if (!STATUS.includes(mark)) {
            throw new Error(`Invalid status with mark: ${mark}. Use only: ${STATUS.join(", ")}`);
        }

        const data = await readJson();
        const target = data.tasks.find(task => task.id === parseInt(id));

        if (!target) {
            throw new Error(`Can't find entry with id: #${id}`);
        }

        target.status = mark;
        target.updatedAt = getFormattedDate();

        await writeJson(data);
        console.log(`Task: #${id} marked as ${mark}`);
    } catch (error) {
        throw error;
    }
}