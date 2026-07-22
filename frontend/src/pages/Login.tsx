import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";

import logo from "../assets/logo-sprim-db.png";

export default function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [isLoading, setIsLoading] =
    useState(false);

  const [error, setError] =
    useState("");

  useEffect(() => {
    const token =
      localStorage.getItem("token");

    if (token) {
      navigate("/dashboard");
    }
  }, [navigate]);

  const handleLogin = async (
    e: React.FormEvent
  ) => {
    e.preventDefault();

    setError("");
    setIsLoading(true);

    try {
      const response =
        await api.post(
          "/auth/login",
          {
            email,
            password,
          }
        );

      localStorage.setItem(
        "token",
        response.data.token
      );

      navigate("/dashboard");
    } catch (error: any) {
      console.error(error);

      setError(
        error.response?.data?.message ??
          "Login gagal. Periksa email dan password."
      );
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="relative min-h-screen overflow-hidden bg-slate-950">

      {/* ================= BACKGROUND ================= */}

      <div className="absolute inset-0">

        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(6,182,212,.18),transparent_35%),radial-gradient(circle_at_bottom_left,rgba(59,130,246,.18),transparent_35%)]" />

        <div
          className="
          absolute
          inset-0
          opacity-[0.05]
          [background-image:linear-gradient(rgba(255,255,255,.12)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.12)_1px,transparent_1px)]
          [background-size:42px_42px]
        "
        />

      </div>

      <div
        className="
          relative
          z-10
          flex
          min-h-screen
          items-center
          justify-center
          px-8
          py-8
        "
      >

      <div
        className="
          grid
          w-full
          max-w-6xl
          min-h-[720px]
          grid-cols-[1fr_1fr]
          overflow-hidden
          rounded-[36px]
          border
          border-cyan-500/20
          bg-slate-900/70
          backdrop-blur-3xl
          shadow-[0_0_80px_rgba(6,182,212,.12)]
        "
      >

          {/* ==================================================== */}
          {/* LEFT PANEL */}
          {/* ==================================================== */}

          <div
            className="
    relative
    flex
    flex-col
    justify-center
    items-center
    px-14
    py-16
  "
          >

            <div className="absolute right-0 top-12 h-72 w-72 rounded-full bg-cyan-500/10 blur-3xl" />

            <img
              src={logo}
              alt="SPRIM Logo"
              className="
                mb-8
                h-28
                w-28
                object-contain
                drop-shadow-xl
              "
            />

            <h1
              className="
              text-5xl
              font-black
              tracking-tight
              text-white
            "
            >
              SPRIM
            </h1>

            <p
              className="
              mt-3
              max-w-md
              text-lg
              leading-8
              text-slate-300
            "
            >
              Predictive Resource &
              Incident Monitoring Engine
            </p>

            <br></br>

            <div className="mt-10 space-y-8">

              <Feature
                title="Real-time Monitoring"
                text="Monitor CPU, Memory, Disk, Network dan Load secara langsung."
              />

              <Feature
                title="AI Incident Prediction"
                text="Random Forest Engine melakukan prediksi insiden secara otomatis."
              />

              <Feature
                title="Intelligent Recommendation"
                text="Memberikan rekomendasi mitigasi berdasarkan kondisi server."
              />

            </div>

          </div>

          {/* ==================================================== */}
          {/* RIGHT PANEL */}
          {/* ==================================================== */}

          <div
            className="
            flex
            items-center
            justify-center
            bg-slate-900/60
            p-12
          "
          >

            <div className="w-full max-w-md">

              <h2 className="text-3xl font-bold text-white">
                Welcome Back
              </h2>

              <p className="mt-2 text-slate-400">
                Sign in to access the SPRIM Dashboard.
              </p>

              {error && (
                <div
                  className="
                  mt-6
                  rounded-xl
                  border
                  border-red-500/30
                  bg-red-500/10
                  px-4
                  py-3
                  text-sm
                  text-red-300
                "
                >
                  {error}
                </div>
              )}

              <form
                onSubmit={handleLogin}
                className="mt-8 space-y-6"
              >
                                {/* ================= EMAIL ================= */}

                <div>

                  <label className="mb-2 block text-sm font-medium text-slate-300">

                    Email Address

                  </label>

                  <input
                    type="email"
                    placeholder="example@email.com"
                    value={email}
                    onChange={(e) =>
                      setEmail(e.target.value)
                    }
                    required
                    className="
                      w-full
                      rounded-2xl
                      border
                      border-slate-700/50
                      bg-slate-800/70
                      px-5
                      py-4
                      text-white
                      placeholder:text-slate-500
                      outline-none
                      transition-all
                      duration-300
                      focus:border-cyan-500
                      focus:ring-4
                      focus:ring-cyan-500/20
                    "
                  />

                </div>

                {/* ================= PASSWORD ================= */}

                <div>

                  <label className="mb-2 block text-sm font-medium text-slate-300">

                    Password

                  </label>

                  <input
                    type="password"
                    placeholder="••••••••••••"
                    value={password}
                    onChange={(e) =>
                      setPassword(e.target.value)
                    }
                    required
                    className="
                      w-full
                      rounded-2xl
                      border
                      border-slate-700/50
                      bg-slate-800/70
                      px-5
                      py-4
                      text-white
                      placeholder:text-slate-500
                      outline-none
                      transition-all
                      duration-300
                      focus:border-cyan-500
                      focus:ring-4
                      focus:ring-cyan-500/20
                    "
                  />

                </div>

                {/* ================= BUTTON ================= */}

                <button
                  type="submit"
                  disabled={isLoading}
                  className="
                    group
                    mt-2
                    flex
                    w-full
                    items-center
                    justify-center
                    gap-3
                    rounded-2xl
                    bg-gradient-to-r
                    from-cyan-500
                    via-sky-500
                    to-blue-600
                    py-4
                    text-lg
                    font-semibold
                    text-white
                    shadow-xl
                    shadow-cyan-500/25
                    transition-all
                    duration-300
                    hover:-translate-y-1
                    hover:shadow-cyan-500/40
                    disabled:cursor-not-allowed
                    disabled:opacity-60
                  "
                >

                  {isLoading ? (

                    <>

                      <svg
                        className="h-5 w-5 animate-spin"
                        xmlns="http://www.w3.org/2000/svg"
                        fill="none"
                        viewBox="0 0 24 24"
                      >

                        <circle
                          cx="12"
                          cy="12"
                          r="10"
                          stroke="currentColor"
                          strokeWidth="4"
                          className="opacity-25"
                        />

                        <path
                          fill="currentColor"
                          className="opacity-75"
                          d="M4 12a8 8 0 018-8V0C5.37 0 0 5.37 0 12h4zm2 5.29A7.96 7.96 0 014 12H0c0 3.04 1.13 5.82 3 7.94l3-2.65z"
                        />

                      </svg>

                      Authenticating...

                    </>

                  ) : (

                    <>

                      Sign In

                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-1"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >

                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M9 5l7 7-7 7"
                        />

                      </svg>

                    </>

                  )}

                </button>

              </form>

              {/* ================= FOOTER ================= */}

              <div className="mt-10 border-t border-slate-700/40 pt-6">

                <p className="text-center text-sm text-slate-500">

                  Powered by

                </p>

                <p className="mt-1 text-center font-semibold text-cyan-400">

                  SPRIM AI Prediction Engine

                </p>

                <p className="mt-4 text-center text-xs text-slate-600">

                  © {new Date().getFullYear()} SPRIM • Version 1.0

                </p>

              </div>

            </div>

          </div>

        </div>

      </div>

    </div>

  );

}

/* =======================================================
   FEATURE COMPONENT
======================================================= */

function Feature({
  title,
  text,
}: {
  title: string;
  text: string;
}) {

  return (

    <div className="flex items-start gap-4">

      <div
        className="
          mt-1
          flex
          h-10
          w-10
          items-center
          justify-center
          rounded-xl
          bg-cyan-500/15
          text-cyan-400
        "
      >

        ✓

      </div>

      <div>

        <h3 className="font-semibold text-white">

          {title}

        </h3>

        <p className="mt-1 leading-7 text-slate-400">

          {text}

        </p>

      </div>

    </div>

  );

}