import axios from "axios";

const PROM_URL =
  "http://localhost:9090/api/v1/query";

export class PrometheusService {

  async query(promql: string) {

    const response =
      await axios.get(
        PROM_URL,
        {
          params: {
            query: promql
          }
        }
      );

    return response.data;
  }
async getCpuUsage() {

  const query = `
  100 * (
    1 -
    avg(
      irate(
        node_cpu_seconds_total{mode="idle"}[15s]
      )
    )
  )
  `;

  const result =
    await this.query(query);

  return Number(
    result.data.result[0].value[1]
  );

}

async getMemoryUsage() {

  const query = `
  (
    (
      node_memory_MemTotal_bytes
      -
      node_memory_MemAvailable_bytes
    )
    /
    node_memory_MemTotal_bytes
  ) * 100
  `;

  const result =
    await this.query(query);

  return Number(
    result.data.result[0].value[1]
  );

}

async getDiskUsage() {

  const query = `
  100 -
  (
    node_filesystem_avail_bytes{
      mountpoint="/",
      fstype!="tmpfs"
    }
    /
    node_filesystem_size_bytes{
      mountpoint="/",
      fstype!="tmpfs"
    }
    * 100
  )
  `;

  const result =
    await this.query(query);

  return Number(
    result.data.result[0].value[1]
  );

}

async getNetworkUsage() {

  const query = `
  rate(
    node_network_receive_bytes_total[5m]
  )
  `;

  const result =
    await this.query(query);

  return Number(
    result.data.result[0].value[1]
  );

}

async getLoadAverage() {

  const query = `
    node_load1
  `;

  const response =
    await this.query(query);

  return Number(
    response.data.result[0].value[1]
  );

}

}