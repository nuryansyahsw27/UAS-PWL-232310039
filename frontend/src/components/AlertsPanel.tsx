export default function AlertsPanel({ notifications }: any) {
  const alerts = notifications?.slice(0, 5) || [];

  return (
    <div className="h-full bg-slate-900/80 backdrop-blur-sm border border-red-500/20 rounded-2xl p-6 shadow-lg shadow-red-500/5 overflow-hidden flex flex-col">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-semibold text-white">Alert Summary</h2>
        <span className="text-xs px-2 py-1 rounded-full bg-red-500/15 text-red-400">
          {alerts.length} Alerts
        </span>
      </div>

      <div className="flex-1 overflow-y-auto pr-1 space-y-3">
        {alerts.length === 0 ? (
          <div className="text-center text-slate-500 py-8">No Active Alerts</div>
        ) : (
          alerts.map((alert: any, idx: number) => (
            <div
              key={alert.id || idx}
              className="bg-red-500/10 border border-red-500/20 rounded-xl p-4 transition hover:bg-red-500/20 hover:border-red-500/40"
            >
              <p className="font-semibold text-red-300">{alert.title}</p>
              <p className="text-sm text-slate-300 mt-1">{alert.message}</p>
            </div>
          ))
        )}
      </div>
    </div>
  );
}