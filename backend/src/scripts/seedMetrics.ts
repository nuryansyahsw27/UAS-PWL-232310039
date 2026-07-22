import { pool } from "../config/database";

async function seedMetrics() {

  for(let i = 0; i < 4000; i++) {

    const cpu =
      Number((Math.random() * 100).toFixed(2));

    const memory =
      Number((30 + Math.random() * 70).toFixed(2));

    const disk =
      Number((10 + Math.random() * 90).toFixed(2));

    const network =
      Number((50 + Math.random() * 1000).toFixed(2));

    const load =
      Number((Math.random() * 15).toFixed(2));

    let label = "NORMAL";
    let recommendation = "System healthy";

    if(
      cpu > 80 ||
      memory > 85 ||
      load > 8
    ) {

      label = "WARNING";
      recommendation =
        "Monitor server resources";

    }

    if(
      cpu > 95 ||
      memory > 95 ||
      disk > 95 ||
      load > 12
    ) {

      label = "CRITICAL";
      recommendation =
        "Immediate action required";

    }

    await pool.query(
      `
      INSERT INTO metrics
      (
        cpu_usage,
        memory_usage,
        disk_usage,
        network_usage,
        load_usage,
        incident_label,
        recommendation
      )
      VALUES
      (
        $1,$2,$3,$4,$5,$6,$7
      )
      `,
      [
        cpu,
        memory,
        disk,
        network,
        load,
        label,
        recommendation
      ]
    );

  }

  console.log(
    "4000 metrics generated"
  );

  process.exit(0);

}

seedMetrics();