import { Request, Response } from "express";
import { MetricsService } from "../services/metrics.service";

const metricsService = new MetricsService();

export class MetricsController {

  async getStats(
    req: Request,
    res: Response
  ) {

    try {

      const stats =
        await metricsService.getStatistics();

      return res.json(stats);

    } catch (error) {

      console.error(error);

      return res.status(500).json({
        message: "Failed to get statistics"
      });

    }

  }

  async getHistory(
  req: Request,
  res: Response
) {

  try {

    const data =
      await metricsService.getHistory();

    return res.json(data);

  } catch(error) {

    console.error(error);

    return res.status(500).json({
      message:
        "Failed to load history"
    });

  }

}

}