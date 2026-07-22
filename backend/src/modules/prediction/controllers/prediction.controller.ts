import { Request, Response } from "express";
import { PredictionService } from "../services/prediction.service";

const predictionService =
  new PredictionService();

export class PredictionController {

  async latest(
    req: Request,
    res: Response
  ) {

    try {

      const prediction =
        await predictionService.getLatestPrediction();

      return res.json(prediction);

    } catch (error) {

      console.error(error);

      return res.status(500).json({
        message:
          "Failed to get latest prediction"
      });

    }

  }

  async history(
    req: Request,
    res: Response
  ) {

    try {

      const predictions =
        await predictionService.getPredictionHistory();

      return res.json(predictions);

    } catch (error) {

      console.error(error);

      return res.status(500).json({
        message:
          "Failed to get prediction history"
      });

    }

  }

  async stats(
    req: Request,
    res: Response
  ) {

    try {

      const stats =
        await predictionService.getPredictionStats();

      return res.json(stats);

    } catch (error) {

      console.error(error);

      return res.status(500).json({
        message:
          "Failed to get prediction stats"
      });

    }

  }

  async accuracy(
  req: Request,
  res: Response
) {

  try {

    const data =
      await predictionService
        .getModelAccuracy();

    return res.json(data);

  } catch(error) {

    return res.status(500).json({
      message:
      "Failed to load accuracy"
    });

  }

}

}