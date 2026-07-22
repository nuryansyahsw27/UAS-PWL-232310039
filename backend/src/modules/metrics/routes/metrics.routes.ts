import { Router } from "express";
import { MetricsController } from "../controllers/metrics.controller";
import { authMiddleware } from "../../../middlewares/auth.middleware";

const router = Router();

const controller =
  new MetricsController();

router.get(
  "/stats",
  authMiddleware,
  controller.getStats
);

router.get(
  "/history",
  authMiddleware,
  controller.getHistory
);

export default router;