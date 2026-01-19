import express from "express";
import { protectRoute } from "../middleware/auth.middleware.js";
import { getMetrics, upsertMetrics } from "../controllers/metrics.controller.js";

const router = express.Router();
router.use(protectRoute);

router.get("/", getMetrics);
router.post("/", upsertMetrics);

export default router;
