import React from "react";
import { useNavigate } from "react-router-dom";

function Sidebar() {
  const navigate = useNavigate();

  return (
    <div className="w-64 min-h-screen bg-blue-800 text-white p-5">

      <h1 className="text-2xl font-bold mb-8">
        🏥 MediBridge AI
      </h1>

      <div className="flex flex-col gap-4">

        <button
          onClick={() => navigate("/")}
          className="bg-blue-600 p-3 rounded-lg"
        >
          🏠 Dashboard
        </button>

        <button
          onClick={() => navigate("/add-patient")}
          className="bg-blue-600 p-3 rounded-lg"
        >
          ➕ Add Patient
        </button>

        <button
          onClick={() => navigate("/insurance-claim")}
          className="bg-blue-600 p-3 rounded-lg"
        >
          📄 Insurance Claim
        </button>

        <button
          onClick={() => navigate("/ai-prediction")}
          className="bg-blue-600 p-3 rounded-lg"
        >
          🤖 AI Analysis
        </button>

        <button
          onClick={() => navigate("/approval-dashboard")}
          className="bg-blue-600 p-3 rounded-lg"
        >
          📋 Approval Dashboard
        </button>

      </div>

    </div>
  );
}

export default Sidebar;