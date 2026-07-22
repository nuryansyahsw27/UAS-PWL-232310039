import { pool }
from "../../../config/database";

import { EmailService }
from "./email.service";

const emailService =
  new EmailService();

export class NotificationService {

  async createAlert(
    predictionId: number,
    prediction: string,
    confidence: number,
    mitigation: string
  ) {

    if (prediction === "NORMAL") {
      return;
    }

    let title =
      "Incident Prediction Alert";

    let message =
      `${prediction} predicted with ${confidence}% confidence`;

    if (prediction === "WARNING") {

      title =
        "Warning Incident Risk";

      message =
        `Potential incident detected with ${confidence}% confidence`;

    }

    if (prediction === "CRITICAL") {

      title =
        "Critical Incident Risk";

      message =
        `Immediate action required. Critical incident predicted with ${confidence}% confidence`;

    }

    // ==========================
    // SAVE TO DATABASE
    // ==========================

        await pool.query(
        `
        INSERT INTO notifications
        (
            prediction_id,
            severity,
            title,
            message,
            mitigation
        )
        VALUES
        (
            $1,$2,$3,$4,$5
        )
        `,
        [
            predictionId,
            prediction,
            title,
            message,
            mitigation
        ]
        );

    // ==========================
    // SEND EMAIL
    // ==========================

    try {

      await emailService.sendAlert(
        prediction,
        confidence,
        mitigation
      );

      console.log(
        "[EMAIL] Alert sent"
      );

    } catch(error) {

      console.error(
        "[EMAIL] Failed:",
        error
      );

    }

  }

    async getLatest() {

    const result =
        await pool.query(
        `
        SELECT
            id,
            prediction_id,
            severity,
            title,
            message,
            mitigation,
            created_at

        FROM notifications

        ORDER BY created_at DESC

        LIMIT 20
        `
        );

    return result.rows;

    }

}