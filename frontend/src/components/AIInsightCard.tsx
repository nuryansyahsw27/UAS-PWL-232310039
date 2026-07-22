interface Props {
  prediction: any;
}

export default function AIInsightCard({ prediction }: Props) {
  const status = prediction?.prediction ?? "UNKNOWN";
  const statusStyle =
    status === "CRITICAL"
      ? "bg-red-500/15 border-red-500/30 text-red-400"
      : status === "WARNING"
      ? "bg-amber-500/15 border-amber-500/30 text-amber-400"
      : "bg-emerald-500/15 border-emerald-500/30 text-emerald-400";

  return (
    <div className="bg-slate-900/80 backdrop-blur-sm border border-slate-700/50 rounded-2xl p-6 shadow-lg h-full">
      <div className="mb-4">
        <h2 className="text-2xl font-bold">AI Prediction</h2>
        <p className="text-slate-400 text-sm">Incident Analysis Engine</p>
      </div>

      <div className={`mb-5 rounded-xl border py-3 text-center text-lg font-bold ${statusStyle}`}>
        {status}
      </div>

      <div className="grid grid-cols-2 gap-4 mb-5">
        <Metric label="Confidence" value={`${prediction?.confidence ?? 0}%`} />
        <Metric label="CPU" value={`${prediction?.cpu_usage ?? 0}%`} />
        <Metric label="Memory" value={`${prediction?.memory_usage ?? 0}%`} />
        <Metric label="Disk" value={`${prediction?.disk_usage ?? 0}%`} />
        <Metric label="Load" value={prediction?.load_usage ?? "-"} />
      </div>

      <div className="mb-4">
        <p className="text-slate-400 text-sm mb-2">Root Cause</p>
        <div className="bg-slate-800/70 rounded-xl p-3 border border-slate-700/50">
          {prediction?.rootCause ?? "No analysis available"}
        </div>
      </div>

      <div>
        <p className="text-slate-400 text-sm mb-2">Recommended Action</p>
        <div className="space-y-2">
          {prediction?.mitigation?.map((item: string, index: number) => (
            <div key={index} className="flex items-start gap-2 bg-slate-800/50 rounded-lg p-2">
              <span className="text-emerald-400">✓</span>
              <span className="text-sm">{item}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function Metric({ label, value }: any) {
  return (
    <div className="bg-slate-800/60 border border-slate-700/40 rounded-lg p-3">
      <p className="text-xs text-slate-500">{label}</p>
      <p className="font-semibold mt-1">{value}</p>
    </div>
  );
}