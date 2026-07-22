import { Request, Response }
from "express";

import { NotificationService }
from "../services/notification.service";

const notificationService =
  new NotificationService();

export class NotificationController {

  async latest(
    req: Request,
    res: Response
  ) {

    try {

      const data =
        await notificationService
          .getLatest();

      return res.json(data);

    } catch(error) {

      return res.status(500).json({
        message:
          "Failed to load notifications"
      });

    }

  }

  

}