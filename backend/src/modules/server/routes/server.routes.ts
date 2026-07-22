import { Router } from "express";

import { ServerController }
from "../controllers/server.controller";

import {
  authMiddleware
}
from "../../../middlewares/auth.middleware";

const router = Router();

const controller =
  new ServerController();

router.get(
  "/",
  authMiddleware,
  controller.getAll
);

router.post(
  "/",
  authMiddleware,
  controller.create
);

router.put(
  "/:id",
  authMiddleware,
  controller.update
);

router.delete(
  "/:id",
  authMiddleware,
  controller.delete
);

export default router;