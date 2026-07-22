import { useNavigate } from "react-router-dom";

export default function Sidebar() {

  const navigate = useNavigate();

  const logout = () => {

    localStorage.removeItem("token");
    navigate("/");

  };

  return (

    <div
      className="
      w-64
      min-h-screen
      bg-slate-900
      border-r
      border-slate-800
      flex
      flex-col
      "
    >

      <div className="p-6">

        <h1
          className="
          text-xl
          font-bold
          text-cyan-400
          "
        >
          Smart Incident
        </h1>

      </div>

      <div className="flex-1 px-4">

        <div className="p-3 rounded-lg bg-slate-800 mb-2">
          Dashboard
        </div>

        <div className="p-3 text-slate-400">
          Monitoring
        </div>

        <div className="p-3 text-slate-400">
          Prediction
        </div>

        <div className="p-3 text-slate-400">
          Alerts
        </div>

        <div className="p-3 text-slate-400">
          Servers
        </div>

      </div>

      <div className="p-4">

        <button
          onClick={logout}
          className="
          w-full
          bg-red-600
          py-2
          rounded-lg
          "
        >
          Logout
        </button>

      </div>

    </div>

  );

}