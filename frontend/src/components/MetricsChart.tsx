import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  Legend,
} from "recharts";

interface Props {
  data: any[];
}

export default function MetricsChart({ data }: Props) {
  return (
    <div className="h-full flex flex-col">
      <div className="mb-4">
        <h2 className="text-2xl font-bold">Infrastructure Metrics</h2>
        <p className="text-slate-400 text-sm">Real-Time Resource Monitoring</p>
      </div>
      <div className="flex-1">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data}>
            <CartesianGrid strokeDasharray="3 3" stroke="#334155" opacity={0.4} />
            <XAxis dataKey="index" stroke="#94a3b8" tick={{ fontSize: 12 }} />
            <YAxis stroke="#94a3b8" tick={{ fontSize: 12 }} />
            <Tooltip
              contentStyle={{
                background: "#0f172a",
                border: "1px solid #334155",
                borderRadius: "12px",
              }}
            />
            <Legend />
            <Line type="monotone" dataKey="cpu" name="CPU" stroke="#06b6d4" strokeWidth={3} dot={false} />
            <Line type="monotone" dataKey="memory" name="Memory" stroke="#22c55e" strokeWidth={3} dot={false} />
            <Line type="monotone" dataKey="disk" name="Disk" stroke="#f59e0b" strokeWidth={3} dot={false} />
            <Line type="monotone" dataKey="load" name="Load" stroke="#ec4899" strokeWidth={3} dot={false} />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}