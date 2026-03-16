import { Task } from "../models/Task.js";


export const createTask = async (req, res) => {

    try {

        const { title, description, assignedTo } = req.body;

        const task = await Task.create({
            title,
            description,
            assignedTo,
            createdBy: req.user._id
        });

        res.status(201).json(task);

    } catch (error) {
        console.log("Error in creating task ", error.message)
        res.status(500).json({ message: error.message });
    }

};


export const getTasks = async (req, res) => {

    try {

        const { status, page = 1, limit = 5, search } = req.query;

        let query = {};

        if (status) query.status = status;

        if (search) query.title = { $regex: search, $options: "i" };

        // USER → only own tasks
        if (req.user.role !== "admin") {
            query.createdBy = req.user._id;
        }

        const tasks = await Task.find(query)
            .populate("createdBy", "name")
            .populate("assignedTo", "name")
            .skip((page - 1) * limit)
            .limit(Number(limit));

        res.status(200).json(tasks);

    } catch (error) {
        console.log("Error in get tasks ", error.message)
        res.status(500).json({ message: error.message });
    }

};
export const getTaskById = async (req, res) => {

    try {

        const task = await Task.findById(req.params.id);

        if (!task) {
            return res.status(404).json({ message: "Task not found" });
        }

        // user restriction
        if (
            req.user.role !== "admin" &&
            task.createdBy.toString() !== req.user._id.toString()
        ) {
            return res.status(403).json({ message: "Not authorized" })
        }

        res.status(200).json(task);

    } catch (error) {
        console.log("Error in get task by id ", error.message)
        res.status(500).json({ message: error.message });
    }

};

export const updateTask = async (req, res) => {

    try {

        const task = await Task.findById(req.params.id);

        if (!task) {
            return res.status(404).json({ message: "Task not found" });
        }

        if (req.user.role !== "admin" && task.createdBy.toString() !== req.user._id.toString()) {
            return res.status(403).json({ message: "Not authorized" });
        }

        const { title, description, status } = req.body;

        task.title = title || task.title;
        task.description = description || task.description;
        task.status = status || task.status;

        const updated = await task.save();

        res.status(200).json(updated);

    } catch (error) {
        console.log("Error in update task by id ", error.message)
        res.status(500).json({ message: error.message });
    }

};

export const deleteTask = async (req, res) => {

    try {

        const task = await Task.findById(req.params.id);

        if (!task) {
            return res.status(404).json({ message: "Task not found" });
        }

        if (
            req.user.role !== "admin" &&
            task.createdBy.toString() !== req.user._id.toString()
        ) {
            return res.status(403).json({ message: "Not authorized" })
        }

        await task.deleteOne();

        res.status(200).json({ message: "Task deleted" });

    } catch (error) {
        console.log("Error in delete task by id ", error.message)
        res.status(500).json({ message: error.message });
    }

};