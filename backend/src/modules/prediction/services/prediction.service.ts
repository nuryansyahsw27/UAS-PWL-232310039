import { pool } from "../../../config/database";
import { MitigationService }
from "../../mitigation/services/mitigation.service";

const mitigationService =
  new MitigationService();

export class PredictionService {

  // ==================================
  // LATEST PREDICTION
  // ==================================

  async getLatestPrediction() {

    const result =
      await pool.query(`
        SELECT
          p.id,
          p.prediction,
          p.confidence,
          p.predicted_at,

          m.cpu_usage,
          m.memory_usage,
          m.disk_usage,
          m.network_usage,
          m.load_usage

        FROM predictions p

        JOIN metrics m
          ON p.metric_id = m.id

        ORDER BY p.predicted_at DESC

        LIMIT 1
      `);

    if (
      result.rows.length === 0
    ) {

      return null;

    }

    const row =
      result.rows[0];

    const trends =
      await this.getTrendAnalysis();

    const mitigation =
      mitigationService.analyze(
        row,
        trends
      );

    return {
      ...row,
      ...mitigation,
      trends
    };

  }

  // ==================================
  // PREDICTION HISTORY
  // ==================================

  async getPredictionHistory(
    limit = 50
  ) {

    const result =
      await pool.query(
        `
        SELECT
          p.id,
          p.prediction,
          p.confidence,
          p.predicted_at

        FROM predictions p

        ORDER BY p.predicted_at DESC

        LIMIT $1
        `,
        [limit]
      );

    return result.rows;

  }

  // ==================================
  // PREDICTION STATS
  // ==================================

  async getPredictionStats() {

    const result =
      await pool.query(`
        SELECT
          prediction,
          COUNT(*) as total

        FROM predictions

        GROUP BY prediction

        ORDER BY prediction
      `);

    return result.rows;

  }

  // ==================================
  // TREND ANALYSIS
  // ==================================

  async getTrendAnalysis() {

    const result =
      await pool.query(`
        SELECT
          cpu_usage,
          memory_usage,
          disk_usage,
          load_usage

        FROM metrics

        WHERE load_usage IS NOT NULL

        ORDER BY id DESC

        LIMIT 20
      `);

    const rows =
      result.rows;

    if (
      rows.length < 10
    ) {

      return {
        cpuTrend:
          "INSUFFICIENT_DATA",

        memoryTrend:
          "INSUFFICIENT_DATA",

        diskTrend:
          "INSUFFICIENT_DATA",

        loadTrend:
          "INSUFFICIENT_DATA"
      };

    }

    const half =
      Math.floor(
        rows.length / 2
      );

    const oldData =
      rows.slice(half);

    const newData =
      rows.slice(0, half);

    const avg = (
      data: any[],
      field: string
    ) => {

      return (
        data.reduce(
          (sum, row) =>
            sum +
            Number(
              row[field]
            ),
          0
        ) /
        data.length
      );

    };

    const getTrend = (
      oldValue: number,
      newValue: number
    ) => {

      if (
        oldValue === 0
      ) {
        return "STABLE";
      }

      const diff =
        (
          (
            newValue -
            oldValue
          ) /
          oldValue
        ) * 100;

      if (
        diff > 10
      ) {
        return "UPWARD";
      }

      if (
        diff < -10
      ) {
        return "DOWNWARD";
      }

      return "STABLE";

    };

    return {

      cpuTrend:
        getTrend(
          avg(
            oldData,
            "cpu_usage"
          ),
          avg(
            newData,
            "cpu_usage"
          )
        ),

      memoryTrend:
        getTrend(
          avg(
            oldData,
            "memory_usage"
          ),
          avg(
            newData,
            "memory_usage"
          )
        ),

      diskTrend:
        getTrend(
          avg(
            oldData,
            "disk_usage"
          ),
          avg(
            newData,
            "disk_usage"
          )
        ),

      loadTrend:
        getTrend(
          avg(
            oldData,
            "load_usage"
          ),
          avg(
            newData,
            "load_usage"
          )
        )

    };

  }

  async getModelAccuracy() {

  const result =
    await pool.query(`
      SELECT
      ROUND(
        AVG(
          CASE
            WHEN p.prediction =
                 m.incident_label
            THEN 1
            ELSE 0
          END
        ) * 100,
        2
      ) AS accuracy

      FROM predictions p

      JOIN metrics m
        ON p.metric_id = m.id

      WHERE m.incident_label
            IS NOT NULL
    `);

  return result.rows[0];

}

}