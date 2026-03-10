import { writeJson, getId, getFormattedDate, readJson, validate } from "../utils.js";
import { STATUS } from "../constants.js";

export const add = async (description) => {
    try {
        validate(description, "Description", "string");
    
        const entry = {
            id: await getId(),
            description: description,
            // STATUS[0] === "todo"
            status: STATUS[0],
            createdAt: getFormattedDate(),
            updatedAt: getFormattedDate(),
        };
    
        const data = await readJson();
        data.tasks.push(entry);
    
        await writeJson(data);
        console.log(`Task added successfully (ID: ${entry.id})`);
    } catch (error) {
        throw error;
    }
};