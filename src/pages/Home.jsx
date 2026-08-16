import { Link } from "react-router-dom";

export default function Home() {
  const modules = [
  {
    title: "Dashboard",
    icon: "📊",
    path: "/dashboard",
    color: "from-blue-600 to-indigo-700",
  },
  {
    title: "Add Patient",
    icon: "➕",
    path: "/add-patient",
    color: "from-blue-600 to-indigo-700",
  },
  {
    title: "Insurance Claim",
    icon: "📄",
    path: "/insurance-claim",
    color: "from-blue-600 to-indigo-700",
  },
  {
    title: "Analysis",
    icon: "🤖",
    path: "/analysis",
    color: "from-blue-600 to-indigo-700",
  },
  {
    title: "Approval Dashboard",
    icon: "📋",
    path: "/approval-dashboard",
    color: "from-blue-600 to-indigo-700",
  },
  {
    title: "Workflow",
    icon: "🏥",
    path: "/workflow",
    color: "from-blue-600 to-indigo-700",
  },
  {
    title: "AI Assistant",
    icon: "🧠",
    path: "/assistant",
    color: "from-blue-600 to-indigo-700",
  },
];
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-950 to-indigo-950 p-8">

      {/* Hero */}
      <div className="bg-gradient-to-r from-blue-600 via-purple-600 to-indigo-700 rounded-3xl p-10 text-white shadow-2xl mb-8">

        <h1 className="text-6xl font-bold mb-3">
          🏥 MediBridge AI
        </h1>

        <p className="text-xl text-blue-100">
          Smart Healthcare Delay Prediction & Insurance Intelligence Platform
        </p>

        <div className="flex flex-wrap gap-4 mt-6">

          <div className="bg-white/20 backdrop-blur-lg px-5 py-3 rounded-xl">
            👨‍⚕️ 1,250+ Patients
          </div>

          <div className="bg-white/20 backdrop-blur-lg px-5 py-3 rounded-xl">
            📄 3,500 Claims
          </div>

          <div className="bg-white/20 backdrop-blur-lg px-5 py-3 rounded-xl">
            🤖 94% AI Accuracy
          </div>

        </div>
      </div>

      {/* Alert */}
      <div className="bg-red-600 animate-pulse text-white rounded-2xl p-5 shadow-xl mb-8">

        🚨 CRITICAL ALERT:
        Ravi Kumar requires immediate surgery approval.
        AI Risk Score: 95%

      </div>

      {/* Stats */}
      <div className="grid md:grid-cols-4 gap-6 mb-10">

        <div className="bg-white/10 backdrop-blur-lg rounded-3xl p-6 text-white border border-white/20">
          <p>Emergency Cases</p>
          <h1 className="text-5xl font-bold text-red-400">4</h1>
        </div>

        <div className="bg-white/10 backdrop-blur-lg rounded-3xl p-6 text-white border border-white/20">
          <p>Pending Claims</p>
          <h1 className="text-5xl font-bold text-yellow-400">18</h1>
        </div>

        <div className="bg-white/10 backdrop-blur-lg rounded-3xl p-6 text-white border border-white/20">
          <p>Approved Claims</p>
          <h1 className="text-5xl font-bold text-green-400">92%</h1>
        </div>

        <div className="bg-white/10 backdrop-blur-lg rounded-3xl p-6 text-white border border-white/20">
          <p>AI Accuracy</p>
          <h1 className="text-5xl font-bold text-cyan-400">94%</h1>
        </div>

      </div>

      {/* Title */}
      <h2 className="text-4xl font-bold text-white mb-8">
        🚀 Healthcare Command Center
      </h2>

      {/* Modules */}
      <div className="grid md:grid-cols-3 gap-8">

        {modules.map((module, index) => (
          <Link
            key={index}
            to={module.path}
            className="group"
          >
            <div
              className={`bg-gradient-to-r ${module.color}
              rounded-3xl p-8 shadow-xl
              hover:scale-105
              hover:rotate-1
              transition-all duration-300`}
            >
              <div className="text-5xl mb-4">
                {module.icon}
              </div>

              <h2 className="text-2xl font-bold text-white">
                {module.title}
              </h2>

              <p className="text-white/80 mt-2">
                Access Module →
              </p>
            </div>
          </Link>
        ))}

      </div>

      {/* Footer */}
      <div className="mt-12 text-center text-gray-300">

        <p>
          🏥 MediBridge AI • Healthcare Innovation Platform
        </p>

        <p className="mt-2">
          Hackathon 2026 Project
        </p>

      </div>

    </div>
  );
}