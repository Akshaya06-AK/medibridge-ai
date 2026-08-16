import { useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import { FaUsers, FaExclamationTriangle } from "react-icons/fa";
import { motion } from "framer-motion";
import Sidebar from "../components/Sidebar";

import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
} from "recharts";

export default function Dashboard() {
  const nav = useNavigate();

  const [patients, setPatients] = useState([]);
  const [claims, setClaims] = useState([]);
  const [search, setSearch] = useState("");

 useEffect(() => {

  const storedPatients =
    JSON.parse(localStorage.getItem("patients")) || [];

  const storedClaims =
    JSON.parse(localStorage.getItem("claims")) || [];

  setPatients(storedPatients);
  setClaims(storedClaims);

}, []);

  const pieData = [
    { name: "Low Risk", value: 60 },
    { name: "Medium Risk", value: 40 },
    { name: "High Risk", value: 18 },
  ];

  const COLORS = ["#22c55e", "#facc15", "#ef4444"];

  const trendData = [
    { month: "Jan", risk: 20 },
    { month: "Feb", risk: 35 },
    { month: "Mar", risk: 28 },
    { month: "Apr", risk: 40 },
    { month: "May", risk: 18 },
    { month: "Jun", risk: 30 },
  ];

  return (
    <div className="flex min-h-screen bg-gradient-to-br from-indigo-100 via-purple-100 to-blue-100">

      {/* Sidebar */}
      <div className="w-64 bg-gradient-to-b from-indigo-700 to-purple-800 text-white p-6 shadow-2xl">

        <h1 className="text-3xl font-bold mb-10">
          MediBridge AI
        </h1>

        <div className="flex flex-col gap-5">

          <button
            onClick={() => nav("/")}
            className="text-left hover:translate-x-2 transition"
          >
            🏠 Home
          </button>

          <button className="text-left font-bold">
            📊 Dashboard
          </button>

          <button
            onClick={() => nav("/add-patient")}
            className="text-left hover:translate-x-2 transition"
          >
            ➕ Add Patient
          </button>

          <button
            onClick={() => nav("/insurance-claim")}
            className="text-left hover:translate-x-2 transition"
          >
            📄 Insurance Claim
          </button>

          <button
            onClick={() => nav("/analysis")}
            className="text-left hover:translate-x-2 transition"
          >
            🤖 Analysis
          </button>
          <button
            onClick={() => nav("/approval-dashboard")}
            className="text-left hover:translate-x-2 transition"
          >
             📋 Approval Dashboard
          </button>

          <button
            onClick={() => nav("/workflow")}
            className="text-left hover:translate-x-2 transition"
          >
            🏥 Workflow
          </button>

          <button
            onClick={() => nav("/assistant")}
            className="text-left hover:translate-x-2 transition"
          >
            🤖 AI Assistant
          </button>

        </div>

      </div>

      {/* Main */}
      <div className="flex-1 p-8">

        {/* Navbar */}
        <div className="bg-white rounded-3xl p-5 shadow-xl flex justify-between items-center mb-8">

          <div className="bg-gradient-to-r from-blue-900 via-purple-800 to-indigo-900 p-8 rounded-3xl text-white mb-6">
  <h1 className="text-4xl font-bold">
    🏥 MediBridge AI Command Center
  </h1>

  <p className="mt-2 text-blue-100">
    Real-Time Healthcare Delay Prediction & Insurance Intelligence Platform
  </p>

  <div className="flex gap-4 mt-4">
    <span className="bg-green-500 px-4 py-2 rounded-full">
      🟢 System Active
    </span>

    <span className="bg-red-500 px-4 py-2 rounded-full">
      🚨 4 Critical Cases
    </span>

    <span className="bg-yellow-500 px-4 py-2 rounded-full">
      ⏳ 8 Pending Claims
    </span>
  </div>
</div>

          <div className="flex gap-3">
            <button className="bg-indigo-600 text-white px-4 py-2 rounded-xl">
              🔔 Alerts
            </button>

            <button className="bg-gray-100 px-4 py-2 rounded-xl">
              👤 Admin
            </button>
          </div>

        </div>

        {/* KPI Cards */}
        <div className="grid md:grid-cols-4 gap-6">

          <motion.div
            whileHover={{ scale: 1.05 }}
            className="bg-white/70 backdrop-blur-lg p-6 rounded-3xl shadow-xl"
          >
            <h3>Total Patients</h3>
            <p className="text-5xl font-bold mt-3 text-indigo-600">
              {patients.length}
            </p>
          </motion.div>

          <motion.div
            whileHover={{ scale: 1.05 }}
            className="bg-white/70 backdrop-blur-lg p-6 rounded-3xl shadow-xl"
          >
            <h3>High Risk</h3>
            <p className="text-5xl font-bold mt-3 text-red-500">
              18
            </p>
          </motion.div>

          <motion.div
            whileHover={{ scale: 1.05 }}
            className="bg-white/70 backdrop-blur-lg p-6 rounded-3xl shadow-xl"
          >
            <h3>Pending Insurance</h3>
            <p className="text-5xl font-bold mt-3 text-yellow-500">
              {
                claims.filter(
                (c) => c.approvalStatus === "Pending"
                ).length
              }
            </p>
          </motion.div>

          <motion.div
            whileHover={{ scale: 1.05 }}
            className="bg-red-500 text-white p-6 rounded-3xl shadow-xl"
          >
            <h3>Emergency Cases</h3>
            <p className="text-5xl font-bold mt-3">
              4
            </p>
          </motion.div>

        </div>

        {/* Charts */}
        <div className="grid md:grid-cols-2 gap-6 mt-8">

          {/* Line Chart */}
          <div className="bg-white/70 backdrop-blur-lg rounded-3xl p-6 shadow-xl">

            <h2 className="text-2xl font-bold mb-4">
              Risk Trend Analysis
            </h2>
           {/* Line Chart */}
<div className="bg-white/70 backdrop-blur-lg rounded-3xl p-6 shadow-xl">

  <h2 className="text-2xl font-bold mb-4">
    Risk Trend Analysis
  </h2>

  <ResponsiveContainer width="100%" height={350}>
    <LineChart data={trendData}>
      <CartesianGrid strokeDasharray="3 3" />
      <XAxis dataKey="month" />
      <YAxis />
      <Tooltip />
      <Line
        type="monotone"
        dataKey="risk"
        stroke="#6366f1"
        strokeWidth={4}
      />
    </LineChart>
  </ResponsiveContainer>

</div>
       
  

          </div>

          {/* Pie Chart */}
          <div className="bg-white/70 backdrop-blur-lg rounded-3xl p-6 shadow-xl">

            <h2 className="text-2xl font-bold mb-4">
              Risk Distribution
            </h2>

            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={pieData}
                  dataKey="value"
                  outerRadius={100}
                  label
                >
                  {pieData.map((entry, index) => (
                    <Cell
                      key={index}
                      fill={COLORS[index]}
                    />
                  ))}
                </Pie>

                <Tooltip />
              </PieChart>
            </ResponsiveContainer>

          </div>

        </div>

        {/* Alerts + Workflow */}
        <div className="grid md:grid-cols-2 gap-6 mt-8">

          <div className="bg-white rounded-3xl p-6 shadow-xl">

            <h2 className="text-2xl font-bold mb-4">
              🚨 Smart Alerts
            </h2>

            <div className="space-y-3">

              <div className="bg-red-100 p-4 rounded-xl">
                High Risk Patient: Ravi
              </div>

              <div className="bg-yellow-100 p-4 rounded-xl">
                Insurance Approval Pending
              </div>

              <div className="bg-blue-100 p-4 rounded-xl">
                AI Accuracy Updated to 94%
              </div>

            </div>

          </div>

          <div className="bg-white rounded-3xl p-6 shadow-xl">

            <h2 className="text-2xl font-bold mb-4">
              🏥 Workflow Status
            </h2>

            <div className="space-y-3">

              <div>📝 Registration ✅</div>
              <div>📄 Insurance ⏳</div>
              <div>👨‍⚕️ Doctor Review</div>
              <div>💊 Treatment</div>
              <div>🏠 Discharge</div>

            </div>

          </div>

        </div>

        {/* AI Assistant */}
        <div className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white p-8 rounded-3xl shadow-xl mt-8">

          <h2 className="text-3xl font-bold">
            AI Healthcare Assistant 🤖
          </h2>

          <p className="mt-3">
            Ask AI about patient risks, insurance delays and recommendations.
          </p>

          <button
            onClick={() => nav("/assistant")}
            className="mt-5 bg-white text-indigo-700 px-5 py-3 rounded-xl font-bold"
          >
            Open Assistant
          </button>

        </div>

        {/* Patient Table */}
        <div className="mt-8 bg-white rounded-3xl p-6 shadow-xl">

          <div className="flex justify-between items-center mb-5">

            <h2 className="text-2xl font-bold">
              Patient Records
            </h2>
            <input
              type="text"
              placeholder="Search Patient Name..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="border p-3 rounded-xl w-80"
            />

            <button
              onClick={() => nav("/add-patient")}
              className="bg-indigo-600 text-white px-4 py-2 rounded-xl"
            >
              + Add Patient
            </button>

          </div>

          <table className="w-full">

            <thead>
              <tr className="border-b">
                <th className="p-3 text-left">ID</th>
                <th className="p-3 text-left">Name</th>
                <th className="p-3 text-left">Age</th>
                <th className="p-3 text-left">Risk</th>
                <th className="p-3 text-left">Status</th>
                <th className="p-3 text-left">Action</th>
              </tr>
            </thead>

            <tbody>

{patients
.filter((patient) =>
  patient.name
    ?.toLowerCase()
    .includes(search.toLowerCase())
)
.map((patient, index) => (

<tr key={index} className="border-b">

<td className="p-3">
  {patient.id}
</td>

<td className="p-3">
  {patient.name}
</td>

<td className="p-3">
  {patient.age}
</td>

<td className="p-3">
  {patient.department}
</td>

<td className="p-3">
  {
    claims.find(
      (c) => c.patientId === patient.id
    )?.insuranceStatus || "No Claim"
  }
</td>


<td className="p-3">
  <button
    onClick={() => {

      const updatedPatients =
        patients.filter((_, i) => i !== index);

      setPatients(updatedPatients);

      localStorage.setItem(
        "patients",
        JSON.stringify(updatedPatients)
      );

    }}
    className="bg-red-600 text-white px-3 py-1 rounded"
  >
    Delete
  </button>
</td>

</tr>

))}

</tbody>

          </table>
          <div className="mt-8 bg-gradient-to-r from-red-500 to-red-700 text-white p-8 rounded-3xl shadow-xl">

  <h2 className="text-3xl font-bold mb-6">
    🚨 Emergency Monitoring Center
  </h2>

  <div className="grid md:grid-cols-3 gap-6">

    <div className="bg-white/20 p-5 rounded-2xl">
      <h3 className="font-bold">Patient</h3>
      <p className="text-2xl mt-2">Ravi Kumar</p>
    </div>

    <div className="bg-white/20 p-5 rounded-2xl">
      <h3 className="font-bold">Condition</h3>
      <p className="text-2xl mt-2">Critical Surgery</p>
    </div>

    <div className="bg-white/20 p-5 rounded-2xl">
      <h3 className="font-bold">Risk Score</h3>
      <p className="text-4xl font-bold mt-2">95%</p>
    </div>

  </div>

</div>
      <div className="mt-8 bg-gradient-to-r from-indigo-600 to-purple-600 text-white p-8 rounded-3xl shadow-xl">

  <h2 className="text-3xl font-bold mb-5">
    AI Delay Prediction
  </h2>

  <div className="grid md:grid-cols-2 gap-5">

    <div className="bg-white/20 p-5 rounded-xl">
      <h3>Delay Probability</h3>
      <p className="text-5xl font-bold">87%</p>
    </div>

    <div className="bg-white/20 p-5 rounded-xl">
      <h3>Predicted Delay</h3>
      <p className="text-5xl font-bold">5 Days</p>
    </div>

  </div>

  <div className="mt-5 bg-white/20 p-5 rounded-xl">
    <h3 className="font-bold mb-3">
      AI Reasons
    </h3>

    <ul className="space-y-2">
      <li>• Insurance Pending</li>
      <li>• Missing Documents</li>
      <li>• Specialist Availability Limited</li>
    </ul>
  </div>

</div>
      <div className="mt-8 bg-white rounded-3xl p-6 shadow-xl">

  <h2 className="text-2xl font-bold mb-5">
    👨‍⚕️ Doctor Availability
  </h2>

  <div className="grid md:grid-cols-3 gap-4">

    <div className="bg-green-100 p-5 rounded-xl">
      <h3>Dr. Kumar</h3>
      <p>Cardiology</p>
      <p>12 Patients</p>
    </div>

    <div className="bg-yellow-100 p-5 rounded-xl">
      <h3>Dr. Priya</h3>
      <p>Neurology</p>
      <p>8 Patients</p>
    </div>

    <div className="bg-blue-100 p-5 rounded-xl">
      <h3>Dr. Arun</h3>
      <p>Orthopedics</p>
      <p>15 Patients</p>
    </div>

  </div>

</div>
       <div className="mt-8 bg-white rounded-3xl p-6 shadow-xl">

  <h2 className="text-2xl font-bold mb-5">
    🔔 Notifications
  </h2>

  <div className="space-y-3">

    <div className="bg-green-100 p-4 rounded-xl">
      Insurance Approved for Priya
    </div>

    <div className="bg-yellow-100 p-4 rounded-xl">
      Insurance Pending for Ammu
    </div>

    <div className="bg-red-100 p-4 rounded-xl">
      High Risk Alert for Ravi
    </div>

  </div>

</div>
       <div className="grid md:grid-cols-4 gap-6 mt-8">

  <div className="bg-white p-6 rounded-3xl shadow-xl">
    <h3>Average Delay</h3>
    <p className="text-4xl font-bold text-orange-500">
      3.2 Days
    </p>
  </div>

  <div className="bg-white p-6 rounded-3xl shadow-xl">
    <h3>Insurance Success</h3>
    <p className="text-4xl font-bold text-green-500">
      92%
    </p>
  </div>

  <div className="bg-white p-6 rounded-3xl shadow-xl">
    <h3>Doctor Utilization</h3>
    <p className="text-4xl font-bold text-blue-500">
      84%
    </p>
  </div>

  <div className="bg-white p-6 rounded-3xl shadow-xl">
    <h3>AI Accuracy</h3>
    <p className="text-4xl font-bold text-purple-500">
      94%
    </p>
  </div>

</div>
      <div className="mt-8 bg-white rounded-3xl p-6 shadow-xl">
  <h2 className="text-2xl font-bold mb-5">
    🛏️ Bed Availability
  </h2>

  <div className="grid md:grid-cols-4 gap-4">

    <div className="bg-green-100 p-5 rounded-xl">
      <h3>Available Beds</h3>
      <p className="text-4xl font-bold">45</p>
    </div>

    <div className="bg-blue-100 p-5 rounded-xl">
      <h3>Occupied Beds</h3>
      <p className="text-4xl font-bold">120</p>
    </div>

    <div className="bg-yellow-100 p-5 rounded-xl">
      <h3>ICU Beds</h3>
      <p className="text-4xl font-bold">12</p>
    </div>

    <div className="bg-red-100 p-5 rounded-xl">
      <h3>Emergency Beds</h3>
      <p className="text-4xl font-bold">4</p>
    </div>

  </div>
</div>
      <div className="mt-8 bg-white rounded-3xl p-6 shadow-xl">

  <h2 className="text-2xl font-bold mb-5">
    🏥 Department Status
  </h2>

  <div className="grid md:grid-cols-4 gap-4">

    <div className="bg-indigo-100 p-5 rounded-xl">
      Cardiology
      <p className="text-3xl font-bold">22</p>
    </div>

    <div className="bg-purple-100 p-5 rounded-xl">
      Neurology
      <p className="text-3xl font-bold">18</p>
    </div>

    <div className="bg-green-100 p-5 rounded-xl">
      Orthopedics
      <p className="text-3xl font-bold">35</p>
    </div>

    <div className="bg-orange-100 p-5 rounded-xl">
      Emergency
      <p className="text-3xl font-bold">12</p>
    </div>

  </div>

</div>
      <div className="mt-8 bg-gradient-to-r from-indigo-700 to-purple-700 text-white p-8 rounded-3xl shadow-xl">

  <h2 className="text-3xl font-bold mb-5">
    🧠 AI Scenario Simulator
  </h2>

  <div className="grid md:grid-cols-3 gap-5">

    <div className="bg-white/20 p-5 rounded-xl">
      <h3>Current Delay</h3>
      <p className="text-4xl font-bold">
        5 Days
      </p>
    </div>

    <div className="bg-white/20 p-5 rounded-xl">
      <h3>If Approved Today</h3>
      <p className="text-4xl font-bold">
        1 Day
      </p>
    </div>

    <div className="bg-white/20 p-5 rounded-xl">
      <h3>Cost Saved</h3>
      <p className="text-4xl font-bold">
        ₹45,000
      </p>
    </div>

  </div>

</div>

<div className="mt-8 bg-gradient-to-r from-green-500 to-emerald-600 text-white p-8 rounded-3xl shadow-xl">

  <h2 className="text-3xl font-bold">
    🤖 AI Recommendations
  </h2>

  <ul className="mt-5 space-y-3">
    <li>✓ Prioritize Ravi for insurance review</li>
    <li>✓ Assign senior doctor</li>
    <li>✓ Complete missing documents</li>
    <li>✓ Reserve ICU bed</li>
  </ul>

</div>
      
        </div>

      </div>
    </div>
    
  );
}