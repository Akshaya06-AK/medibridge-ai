import { useNavigate } from "react-router-dom";

export default function Analysis() {
  const nav = useNavigate();

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-100 via-purple-100 to-blue-100 p-10">

      <button
        onClick={() => nav("/dashboard")}
        className="mb-6 bg-indigo-600 text-white px-4 py-2 rounded-xl"
      >
        ← Dashboard
      </button>

      <div className="max-w-4xl mx-auto backdrop-blur-lg bg-white/70 border border-white/40 rounded-3xl shadow-2xl p-8">

        <h1 className="text-4xl font-bold mb-6">
          AI Patient Analysis 🤖
        </h1>

        <div className="space-y-4">

          <div className="p-4 bg-yellow-50 rounded-xl">
            <h2 className="font-bold text-yellow-700">
              Risk Level
            </h2>

            <p>Medium Risk</p>
          </div>

          <div className="p-4 bg-blue-50 rounded-xl">
            <h2 className="font-bold text-blue-700">
              AI Prediction
            </h2>

            <p>
              Insurance approval delay may affect treatment scheduling.
            </p>
          </div>

          <div className="p-4 bg-green-50 rounded-xl">
            <h2 className="font-bold text-green-700">
              Recommendation
            </h2>

            <p>
              Prioritize insurance verification and document submission.
            </p>
          </div>

        </div>

      </div>

    </div>
  );
}