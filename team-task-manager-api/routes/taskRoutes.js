import express from "express"
import protect from "../middlewares/authMiddleware.js";
import isAdmin from "../middlewares/roleMiddleware.js";
import {
createTask,
getTasks,
getTaskById,
updateTask,
deleteTask
} from "../controllers/taskController.js";

const router = express.Router();

router.post("/", protect, createTask);
router.get("/", protect, getTasks);
router.get("/:id", protect, getTaskById);
router.put("/:id", protect, updateTask);
router.delete("/:id", protect, deleteTask);

// admin only
router.get("/admin/all", protect, isAdmin, getTasks);
router.get("/admin/:id", protect, isAdmin, getTaskById);
router.put("/admin/:id", protect, isAdmin, updateTask);
router.delete("/admin/:id", protect, isAdmin, deleteTask);

export default router;