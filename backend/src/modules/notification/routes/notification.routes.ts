import { Router }
from "express";

import {
  NotificationController
}
from "../controllers/notification.controller";

import {
  authMiddleware
}
from "../../../middlewares/auth.middleware";

const router = Router();

const controller =
  new NotificationController();

router.get(
  "/latest",
  authMiddleware,
  controller.latest.bind(controller)
);

export default router;