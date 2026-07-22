export default function DashboardHeader() {
  return (
    <div className="mb-4">
      <div
        className="
        flex
        items-center
        justify-between
        "
      >
        <div>
          <h1
            className="
            text-4xl
            font-bold
            tracking-tight
            "
          >
            Smart IT Incident
            Prediction
          </h1>

          <p
            className="
            text-slate-400
            text-sm
            mt-1
            "
          >
            Predictive Monitoring &
            Incident Prevention
          </p>
        </div>

        <div
          className="
          px-4
          py-3
          rounded-xl
          bg-slate-900/80
          backdrop-blur-sm
          border
          border-green-500/20
          "
        >
          <div
            className="
            text-xs
            text-slate-400
            "
          >
            Dashboard Status
          </div>

          <div
            className="
            text-green-400
            font-semibold
            text-xl
            "
          >
            Live Monitoring
          </div>
        </div>
      </div>
    </div>
  );
}