import express from "express";
import { protectRoute } from "../middleware/auth.middleware.js";
import { summarizeNotes } from "../controllers/notes.controller.js";

const router = express.Router();
router.use(protectRoute);

router.post("/summarize", summarizeNotes);

export default router;
