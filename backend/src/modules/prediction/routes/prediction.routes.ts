import { Router } from "express";

import { PredictionController }
from "../controllers/prediction.controller";

import {
  authMiddleware
}
from "../../../middlewares/auth.middleware";

const router = Router();

const controller =
  new PredictionController();

router.get(
  "/latest",
  authMiddleware,
  controller.latest
);

router.get(
  "/history",
  authMiddleware,
  controller.history
);

router.get(
  "/stats",
  authMiddleware,
  controller.stats
);

router.get(
  "/accuracy",
  authMiddleware,
  controller.accuracy.bind(
    controller
  )
);

export default router;