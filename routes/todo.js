import express from 'express';
import authMiddleware from "../middlewares/auth.js"
import {create, remove, update,fetch} from "../controllers/todo.js";

const router=express.Router();
router.post("/create",authMiddleware,create);
router.get("/fetch",authMiddleware,fetch);
router.delete("/delete/:id",authMiddleware,remove);
router.put("/update/:id",authMiddleware,update);
export default router;
