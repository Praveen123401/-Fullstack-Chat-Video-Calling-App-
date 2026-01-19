import express from "express";
import { protectRoute } from "../middleware/auth.middleware.js";
import { 
  chatWithGPT, 
  chatWithClaude, 
  chatWithGemini 
} from "../controllers/ai.controller.js";

const router = express.Router();

router.post("/gpt", protectRoute, chatWithGPT);
router.post("/claude", protectRoute, chatWithClaude);
router.post("/gemini", protectRoute, chatWithGemini);

export default router;
