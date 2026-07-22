import cron from "node-cron";
import { MetricsService } from "./services/metrics.service";

const metricsService =
  new MetricsService();

export const startCollector = () => {

  cron.schedule(
    "*/5 * * * * *",
    async () => {

      console.log(
        "Collecting metrics..."
      );

      await metricsService.collectMetrics();

    }
  );

};