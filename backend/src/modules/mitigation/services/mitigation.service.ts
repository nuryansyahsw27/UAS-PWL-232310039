export class MitigationService {

  analyze(
    metric: any,
    trends?: {
      cpuTrend?: string;
      memoryTrend?: string;
      diskTrend?: string;
      loadTrend?: string;
    }
  ) {

    let rootCause =
      "System Stable";

    let incidentRisk =
      "Low Risk";

    const mitigation:string[] = [];

    // =====================
    // CPU
    // =====================

    if (
      Number(metric.cpu_usage) >= 85
    ) {

      rootCause =
        "High CPU Usage";

      incidentRisk =
        "CPU Saturation";

      mitigation.push(
        "Check top CPU consuming processes",
        "Review scheduled jobs",
        "Scale application instances",
        "Investigate abnormal workload spikes"
      );

    }

    if (
      trends?.cpuTrend === "UPWARD"
    ) {

      mitigation.push(
        "CPU trend increasing, review active workloads"
      );

      mitigation.push(
        "Prepare autoscaling if utilization continues rising"
      );

    }

    // =====================
    // MEMORY
    // =====================

    if (
      Number(metric.memory_usage) >= 85
    ) {

      rootCause =
        "High Memory Usage";

      incidentRisk =
        "Memory Exhaustion";

      mitigation.push(
        "Investigate memory leaks",
        "Restart affected services",
        "Increase memory allocation",
        "Review container memory limits"
      );

    }

    if (
      trends?.memoryTrend === "UPWARD"
    ) {

      mitigation.push(
        "Memory usage trend increasing"
      );

      mitigation.push(
        "Review application memory consumption"
      );

    }

    // =====================
    // DISK
    // =====================

    if (
      Number(metric.disk_usage) >= 85
    ) {

      rootCause =
        "High Disk Utilization";

      incidentRisk =
        "Storage Capacity Risk";

      mitigation.push(
        "Clean temporary files",
        "Rotate logs",
        "Delete obsolete backups",
        "Extend storage capacity"
      );

    }

    if (
      trends?.diskTrend === "UPWARD"
    ) {

      mitigation.push(
        "Disk consumption increasing"
      );

      mitigation.push(
        "Review storage growth patterns"
      );

    }

    // =====================
    // LOAD
    // =====================

    if (
      Number(metric.load_usage) >= 8
    ) {

      rootCause =
        "High System Load";

      incidentRisk =
        "Resource Contention";

      mitigation.push(
        "Investigate workload spikes",
        "Review running processes",
        "Scale compute resources"
      );

    }

    if (
      trends?.loadTrend === "UPWARD"
    ) {

      mitigation.push(
        "Server load trend increasing"
      );

      mitigation.push(
        "Monitor concurrent workload growth"
      );

    }

    // =====================
    // NETWORK
    // =====================

    if (
      Number(metric.network_usage) >= 500
    ) {

      rootCause =
        "High Network Traffic";

      incidentRisk =
        "Network Congestion";

      mitigation.push(
        "Inspect traffic patterns",
        "Review firewall logs",
        "Check unusual traffic spikes",
        "Consider bandwidth scaling"
      );

    }

    // =====================
    // HEALTHY
    // =====================

    if (
      mitigation.length === 0
    ) {

      mitigation.push(
        "System operating normally"
      );

      mitigation.push(
        "Continue routine monitoring"
      );

    }

    return {
      rootCause,
      incidentRisk,
      mitigation
    };

  }

}