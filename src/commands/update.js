import { getFormattedDate, readJson, validate, writeJson } from "../utils.js"

export const update = async (id, description) => {
    try {
        validate(id, "Id", "integer");
        validate(description, "Description", "string");

        const data = await readJson();
        const target = data.tasks.find(task => task.id === parseInt(id));

        if (!target) {
            throw new Error(`Can't find entry with id: ${id}`);
        }

        target.description = description;
        target.updatedAt = getFormattedDate();

        await writeJson(data);
        console.log(`Task updated: #${id}`);
    } catch (error) {
        throw error;
    }
}