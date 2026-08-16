import React, { useState, useEffect } from "react";

function ApprovalDashboard() {

  const [claims, setClaims] = useState([]);

  useEffect(() => {

    const storedClaims =
      JSON.parse(localStorage.getItem("claims")) || [];

    setClaims(storedClaims);

  }, []);

  const updateStatus = (index, status) => {

    const updatedClaims = [...claims];

    updatedClaims[index].approvalStatus = status;

    localStorage.setItem(
      "claims",
      JSON.stringify(updatedClaims)
    );

    setClaims(updatedClaims);

    alert(`Claim ${status} Successfully ✅`);

  };

  return (

    <div className="min-h-screen bg-gray-100 p-8">

      <h1 className="text-3xl font-bold text-blue-700 mb-6">
        📋 Insurance Approval Dashboard
      </h1>

      <div className="bg-white shadow-lg rounded-xl p-6">

        <table className="w-full border">

          <thead>
            <tr className="bg-blue-100">
              <th className="p-3 border">Patient ID</th>
              <th className="p-3 border">Patient Name</th>
              <th className="p-3 border">Insurance</th>
              <th className="p-3 border">Claim Amount</th>
              <th className="p-3 border">AI Prediction</th>
              <th className="p-3 border">Status</th>
              <th className="p-3 border">Action</th>
            </tr>
          </thead>

          <tbody>

            {claims.map((claim, index) => (

              <tr key={index}>

                <td className="p-3 border">
                  {claim.patientId}
                </td>

                <td className="p-3 border">
                  {claim.patientName}
                </td>

                <td className="p-3 border">
                  {claim.insuranceProvider}
                </td>

                <td className="p-3 border">
                  ₹{claim.claimAmount}
                </td>

                <td className="p-3 border">
                  {claim.prediction}
                </td>

                <td className="p-3 border">
                  {claim.approvalStatus}
                </td>

                <td className="p-3 border space-x-2">

                  <button
                    onClick={() =>
                      updateStatus(index, "Approved")
                    }
                    className="bg-green-600 text-white px-3 py-1 rounded"
                  >
                    Approve
                  </button>

                  <button
                    onClick={() =>
                      updateStatus(index, "Rejected")
                    }
                    className="bg-red-600 text-white px-3 py-1 rounded"
                  >
                    Reject
                  </button>

                </td>

              </tr>

            ))}

          </tbody>

        </table>

      </div>

    </div>

  );
}

export default ApprovalDashboard;