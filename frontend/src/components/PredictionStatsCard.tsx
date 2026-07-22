interface Props {
  stats: any[];
}

export default function PredictionStatsCard({ stats }: Props) {
  return (
    <div className="h-full bg-slate-900/80 backdrop-blur-sm border border-violet-500/20 rounded-2xl p-6 shadow-lg shadow-violet-500/5">
      <h2 className="text-lg font-semibold mb-4">Prediction Distribution</h2>
      <div className="space-y-3">
        {stats?.map((item) => (
          <div
            key={item.prediction}
            className="bg-slate-800/80 rounded-xl px-4 py-3 flex items-center justify-between border border-slate-700/50"
          >
            <span className="font-medium">{item.prediction}</span>
            <span className="text-cyan-400 text-xl font-bold">{item.total}</span>
          </div>
        ))}
      </div>
    </div>
  );
}