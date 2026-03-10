import { writeJson, readJson, validate } from "../utils.js";

export const remove = async (id) => {
    try {
        validate(id, "Id", "integer");

        const data = await readJson();
        const length = data.tasks.length;

        data.tasks = data.tasks.filter(task => task.id !== parseInt(id));
    
        if (data.tasks.length === length) {
            throw new Error(`Can't find entry with id: ${id}`);
        }

        // replace all tasks index with new one
        data.tasks.forEach((task, index) => {
            task.id = index + 1;
        });

        data.lastId = data.tasks.length;

        await writeJson(data);
        console.log(`Deleted task: #${id}`);
    } catch (error) {
        throw error;
    }
}