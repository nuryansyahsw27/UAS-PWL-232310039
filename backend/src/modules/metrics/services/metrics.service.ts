import { pool } from "../../../config/database";
import { PrometheusService } from "./prometheus.service";
import { runPrediction }
from "../../../scripts/runPrediction";

const prometheus =
  new PrometheusService();

export class MetricsService {

  async collectMetrics() {

    const cpu =
      await prometheus.getCpuUsage();

    const memory =
      await prometheus.getMemoryUsage();

    const disk =
      await prometheus.getDiskUsage();

    const network =
      await prometheus.getNetworkUsage();

    const load =
      await prometheus.getLoadAverage();

    await pool.query(
      `
      INSERT INTO metrics
      (
        cpu_usage,
        memory_usage,
        disk_usage,
        network_usage,
        load_usage
      )
      VALUES
      (
        $1,$2,$3,$4,$5
      )
      `,
      [
        cpu,
        memory,
        disk,
        network,
        load
      ]
    );

    runPrediction();

    console.log(
      "Metrics collected:",
      {
        cpu,
        memory,
        disk,
        network,
        load
      }
    );

  }

  async getStatistics() {

    const result =
      await pool.query(
        `
        SELECT

          COUNT(*) as total_records,

          ROUND(
            AVG(cpu_usage)::numeric,
            2
          ) as avg_cpu,

          ROUND(
            AVG(memory_usage)::numeric,
            2
          ) as avg_memory,

          ROUND(
            AVG(disk_usage)::numeric,
            2
          ) as avg_disk,

          ROUND(
            AVG(network_usage)::numeric,
            2
          ) as avg_network,

          ROUND(
            AVG(load_usage)::numeric,
            2
          ) as avg_load,

          ROUND(
            MAX(cpu_usage)::numeric,
            2
          ) as max_cpu,

          ROUND(
            MAX(memory_usage)::numeric,
            2
          ) as max_memory,

          ROUND(
            MAX(load_usage)::numeric,
            2
          ) as max_load

        FROM metrics
        `
      );

    return result.rows[0];

  }

  async getHistory() {

    const result =
      await pool.query(
        `
        SELECT

          cpu_usage,
          memory_usage,
          disk_usage,
          network_usage,
          load_usage,
          collected_at

        FROM metrics

        ORDER BY id DESC

        LIMIT 100
        `
      );

    return result.rows.reverse();

  }

}