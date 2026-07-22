import logo from '../assets/logo-sprim-db.png'

import { useEffect, useMemo, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";

import SummaryCards from "../components/SummaryCards";
import MetricsChart from "../components/MetricsChart";
import AIInsightCard from "../components/AIInsightCard";
import PredictionStatsCard from "../components/PredictionStatsCard";
import AccuracyCard from "../components/AccuracyCard";

import {
  getStats,
  getHistory,
} from "../services/metricsService";

import {
  getPrediction,
  getPredictionStats,
  getModelAccuracy,
} from "../services/predictionService";

import { getServers } from "../services/serverService";
import { getNotifications } from "../services/notificationService";

const safeFixed = (
  value: any,
  digits: number = 2
): string => {
  const num = Number(value);
  return isNaN(num)
    ? "0.00"
    : num.toFixed(digits);
};

interface TrendResult {
  label: string;
  color: string;
  bar: string;
  percent: number;
}

export default function Dashboard() {

  const navigate = useNavigate();

  const [stats, setStats] = useState<any>(null);
  const [history, setHistory] = useState<any[]>([]);
  const [prediction, setPrediction] = useState<any>(null);
  const [predictionStats, setPredictionStats] = useState<any[]>([]);
  const [accuracy, setAccuracy] = useState<any>(null);
  const [servers, setServers] = useState<any[]>([]);
  const [notifications, setNotifications] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [notificationsWithTime, setNotificationsWithTime] = useState<
    { notification: any; timestamp: number }[]
  >([]);

  const prevNotificationIds = useRef<Set<string>>(new Set());

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/");
  };

  useEffect(() => {
    const timer = setInterval(() => {
      const now = Date.now();
      setNotificationsWithTime((prev) =>
        prev.filter((item) => now - item.timestamp < 10000)
      );
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const loadDashboard = async () => {
    try {
      const [
        statsData,
        historyData,
        predictionData,
        predictionStatsData,
        accuracyData,
        serversData,
        notificationsData,
      ] = await Promise.all([
        getStats(),
        getHistory(),
        getPrediction(),
        getPredictionStats(),
        getModelAccuracy(),
        getServers(),
        getNotifications(),
      ]);

      setStats(statsData);
      setPrediction(predictionData);
      setPredictionStats(predictionStatsData);
      setAccuracy(accuracyData);
      setServers(serversData);
      setNotifications(notificationsData);

      const currentIds = new Set<string>(
        notificationsData.map((n: any) => String(n.id || n.title))
      );

      const newNotifications = notificationsData.filter(
        (n: any) => !prevNotificationIds.current.has(String(n.id || n.title))
      );

      if (newNotifications.length > 0) {
        const now = Date.now();
        setNotificationsWithTime((prev) => [
          ...prev,
          ...newNotifications.map((n: any) => ({
            notification: n,
            timestamp: now,
          })),
        ]);
        prevNotificationIds.current = currentIds;
      }

      const formatted = historyData.map((item: any, index: number) => ({
        index,
        cpu: Number(item.cpu_usage),
        memory: Number(item.memory_usage),
        disk: Number(item.disk_usage),
        load: Number(item.load_usage) || 0,
      }));

      setHistory(formatted);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadDashboard();
    const timer = setInterval(loadDashboard, 5000);
    return () => clearInterval(timer);
  }, []);

  const calculateTrend = (
    key: "cpu" | "memory" | "disk" | "load"
  ): TrendResult => {
    if (history.length < 10) {
      return {
        label: "COLLECTING",
        color: "text-slate-400",
        bar: "bg-slate-500",
        percent: 15,
      };
    }

    const recent = history.slice(-5);
    const previous = history.slice(-10, -5);

    const avgRecent =
      recent.reduce((a, b) => a + b[key], 0) / recent.length;
    const avgPrevious =
      previous.reduce((a, b) => a + b[key], 0) / previous.length;

    const diff = avgRecent - avgPrevious;

    if (diff > 2) {
      return {
        label: "UPWARD",
        color: "text-red-400",
        bar: "bg-red-500",
        percent: Math.min(avgRecent, 100),
      };
    }
    if (diff < -2) {
      return {
        label: "DOWNWARD",
        color: "text-cyan-400",
        bar: "bg-cyan-500",
        percent: Math.min(avgRecent, 100),
      };
    }
    return {
      label: "STABLE",
      color: "text-emerald-400",
      bar: "bg-emerald-500",
      percent: Math.min(avgRecent, 100),
    };
  };

  const cpuTrend = useMemo(() => calculateTrend("cpu"), [history]);
  const memoryTrend = useMemo(() => calculateTrend("memory"), [history]);
  const diskTrend = useMemo(() => calculateTrend("disk"), [history]);
  const loadTrend = useMemo(() => calculateTrend("load"), [history]);

  const activeNotifications = notificationsWithTime.map((item) => item.notification);
  const recentAlerts = activeNotifications.slice(0, 5);

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-950 flex items-center justify-center text-white">
        Loading Dashboard...
      </div>
    );
  }

  return (
    // ===== WRAPPER UTAMA – Full height, no scroll, dengan jarak tepi =====
    <div className="h-screen overflow-hidden bg-slate-950 text-white px-6 py-3">
      <div className="w-full max-w-[1700px] mx-auto flex flex-col h-full gap-1">

        {/* ================= HEADER ================= */}
        <header className="flex items-center justify-between border-b border-slate-700/40 pb-2">
          <div className="flex items-center space-x-3">
            <img
              src={logo}
              alt="SPRIM Logo"
              style={{ height: '40px', width: 'auto' }}
            />
            <div className="space-y-0">
              <h1 className="text-2xl font-bold tracking-tight">SPRIM</h1>
              <p className="text-xs text-slate-400 leading-tight">
                Smart Predictive Resource & Incident Monitoring Engine
              </p>
            </div>
          </div>
          <button
            onClick={handleLogout}
            className="rounded-xl border border-slate-700 bg-slate-800 px-4 py-1.5 hover:bg-slate-700 transition-all duration-300 text-sm"
          >
            Logout
          </button>
        </header>

        {/* ================= SUMMARY CARDS (komponen eksternal) ================= */}
        <SummaryCards stats={stats} prediction={prediction} />

        {/* ================= 5 METRIC CARDS ================= */}
        <div className="grid grid-cols-5 gap-2">
          <MetricCard
            title="Confidence"
            value={`${safeFixed(prediction?.confidence, 2)}%`}
            color="text-cyan-400"
          />
          <MetricCard
            title="Current CPU"
            value={`${safeFixed(prediction?.cpu_usage ?? stats?.cpu_usage, 2)}%`}
            color="text-white"
          />
          <MetricCard
            title="Current Memory"
            value={`${safeFixed(prediction?.memory_usage ?? stats?.memory_usage, 2)}%`}
            color="text-white"
          />
          <MetricCard
            title="Incident"
            value={prediction?.prediction ?? "NORMAL"}
            color={
              prediction?.prediction === "CRITICAL"
                ? "text-red-400"
                : prediction?.prediction === "WARNING"
                ? "text-yellow-400"
                : "text-emerald-400"
            }
          />

        <MetricCard
          title="Root Cause"
          value={
            prediction?.rootCause ??
            "System Stable"
          }
          color="text-white"
        />
        </div>

        {/* ================= MAIN GRID (KIRI + KANAN) ================= */}
        <div className="grid grid-cols-12 gap-3 flex-1 min-h-0">

          {/* ===== KIRI (8 kolom) ===== */}
          <div className="col-span-8 flex flex-col gap-2 min-h-0">

            {/* Trend + Infrastructure Status */}
            <div className="grid grid-cols-2 gap-2 flex-shrink-0">
              {/* Trend */}
              <div className="rounded-2xl border border-cyan-500/10 bg-slate-900/70 p-4">
                <h2 className="text-base font-semibold">Trend Analysis</h2>
                <p className="text-xs text-slate-400 mt-0.5 mb-4">
                  Real-time infrastructure trend
                </p>
                <div className="space-y-4">
                  {[
                    { title: "CPU", trend: cpuTrend },
                    { title: "Memory", trend: memoryTrend },
                    { title: "Disk", trend: diskTrend },
                    { title: "Load", trend: loadTrend },
                  ].map((item) => (
                    <div key={item.title}>
                      <div className="flex justify-between mb-1">
                        <span className="text-sm text-slate-300">{item.title}</span>
                        <span className={`text-sm font-semibold ${item.trend.color}`}>
                          {item.trend.label}
                        </span>
                      </div>
                      <div className="h-1.5 rounded-full overflow-hidden bg-slate-800">
                        <div
                          className={`${item.trend.bar} h-full transition-all duration-500`}
                          style={{ width: `${item.trend.percent}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Infrastructure Status */}
              <div className="rounded-2xl border border-cyan-500/10 bg-slate-900/70 p-4">
                <h2 className="text-base font-semibold mb-3">Infrastructure Status</h2>
                <div className="space-y-3">
                  <StatusRow
                    label="Servers"
                    value={servers?.length ?? 0}
                    color="bg-cyan-500"
                  />
                  <StatusRow
                    label="Notifications"
                    value={notifications?.length ?? 0}
                    color="bg-yellow-500"
                  />
                  <StatusRow
                    label="Predictions"
                    value={predictionStats?.reduce(
                      (acc: number, item: any) => acc + Number(item.total),
                      0
                    )}
                    color="bg-emerald-500"
                  />
                </div>
              </div>
            </div>

            {/* Chart */}
            <div className="rounded-2xl border border-cyan-500/20 bg-slate-900/80 p-3 shadow-lg shadow-cyan-500/5 h-[250px] flex-shrink-0">
              <MetricsChart data={history} />
            </div>

            {/* Recent Alerts */}
            <div className="rounded-2xl border border-cyan-500/10 bg-slate-900/70 p-4 flex-1 min-h-0 flex flex-col">
              <div className="flex items-center justify-between mb-2">
                <div>
                  <h2 className="text-base font-semibold">Recent Alerts</h2>
                  <p className="text-xs text-slate-400">Latest detected incidents</p>
                </div>
                <span className="text-xs text-slate-500">{recentAlerts.length} Alerts</span>
              </div>
              <div className="space-y-2 overflow-y-auto flex-1 pr-1">
                {recentAlerts.length === 0 ? (
                  <div className="flex h-16 items-center justify-center rounded-xl border border-dashed border-slate-700 text-slate-500 text-sm">
                    No Active Alerts
                  </div>
                ) : (
                  recentAlerts.map((alert: any, idx: number) => (
                    <div
                      key={alert.id ?? idx}
                      className="rounded-xl border border-slate-700/50 bg-slate-800/50 p-3"
                    >
                      <div className="font-semibold text-sm">{alert.title}</div>
                      <div className="text-xs text-slate-400 mt-1 leading-5">{alert.message}</div>
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>

          {/* ===== KANAN (4 kolom) ===== */}
          <div className="col-span-4 flex flex-col gap-2 min-h-0">
            {/* AI Insight */}
            <div className="flex-1 min-h-0">
              <AIInsightCard prediction={prediction} />
            </div>

            {/* Accuracy & PredictionStats */}
            <div className="grid grid-cols-2 gap-2 flex-shrink-0">
              <AccuracyCard accuracy={accuracy} />
              <PredictionStatsCard stats={predictionStats} />
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}

/* =======================================================
   HELPER COMPONENTS (diperkecil ukuran & padding)
======================================================= */

function MetricCard({
  title,
  value,
  color,
}: {
  title: string;
  value: any;
  color: string;
}) {
  return (
    <div
      className="
        rounded-2xl
        border
        border-cyan-500/10
        bg-slate-900/70
        p-3
        text-center
        transition-all
        duration-300
        hover:-translate-y-0.5
        hover:border-cyan-500/20
      "
    >
      <div className="text-[10px] uppercase tracking-[0.12em] text-slate-500 mb-1">
        {title}
      </div>
      <div className={`text-base font-bold leading-tight break-words ${color}`}>
        {value}
      </div>
    </div>
  );
}

function StatusRow({
  label,
  value,
  color,
}: {
  label: string;
  value: number;
  color: string;
}) {
  return (
    <div>
      <div className="flex justify-between mb-1">
        <span className="text-sm text-slate-400">{label}</span>
        <span className="text-sm font-semibold">{value}</span>
      </div>
      <div className="h-1.5 bg-slate-800 rounded-full overflow-hidden">
        <div
          className={`${color} h-full`}
          style={{ width: `${Math.min(100, value > 0 ? 100 : 10)}%` }}
        />
      </div>
    </div>
  );
}