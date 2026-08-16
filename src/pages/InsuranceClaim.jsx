import React, { useState, useEffect } from "react";

function InsuranceClaim() {

  const [claim, setClaim] = useState({

    patientId: "",
    patientName: "",
    insuranceProvider: "",
    policyNumber: "",
    claimAmount: "",
    treatmentCost: "",
    treatmentType: "",
    documents: "",
    claimStatus: "Submitted",
    waitingDays: "",
    previousDelay: "",
    communication: "",
    complexity: ""

  });

  useEffect(() => {

  const patients =
    JSON.parse(localStorage.getItem("patients")) || [];

  if (patients.length > 0) {

    const latestPatient =
      patients[patients.length - 1];

    setClaim((prev) => ({
      ...prev,

      patientId: latestPatient.id,

      patientName: latestPatient.name,

      insuranceProvider:
        latestPatient.insurance,

      policyNumber:
        latestPatient.policyNumber,

      treatmentType:
        latestPatient.treatment,
    }));

  }

}, []);

  const handleChange = (e) => {

    setClaim({
      ...claim,
      [e.target.name]: e.target.value
    });

  };


  const submitClaim = (e) => {

  e.preventDefault();

  const claims =
    JSON.parse(localStorage.getItem("claims")) || [];

  const prediction =
    claim.documents === "Missing Documents" ||
    claim.complexity === "High" ||
    Number(claim.waitingDays) > 7
      ? "High Delay Risk"
      : "Low Delay Risk";

  const claimData = {
    ...claim,
    prediction,
    submittedAt: new Date().toLocaleString(),
    approvalStatus: "Pending",
  };

  claims.push(claimData);

  localStorage.setItem(
    "claims",
    JSON.stringify(claims)
  );

  alert(
    `Claim Submitted Successfully ✅\nAI Prediction: ${prediction}`
  );
};



  return (

    <div className="min-h-screen bg-gray-100 p-8">


      <h1 className="text-3xl font-bold text-blue-700 mb-6">
        🏥 Insurance Claim Entry
      </h1>



      <div className="bg-white rounded-2xl shadow-xl p-8">


        <form 
          onSubmit={submitClaim}
          className="grid grid-cols-2 gap-6"
        >



          {/* Patient Details */}


          <div>
            <label className="font-semibold">
              Patient ID
            </label>

            <input
              name="patientId"
              value={claim.patientId}
              onChange={handleChange}
              placeholder="MB101"
              className="w-full p-3 border rounded-lg"
            />

          </div>



          <div>
            <label className="font-semibold">
              Patient Name
            </label>

            <input
              name="patientName"
              value={claim.patientName}
              onChange={handleChange}
              placeholder="Patient Name"
              className="w-full p-3 border rounded-lg"
            />

          </div>




          {/* Insurance Details */}


          <div>
            <label className="font-semibold">
              Insurance Provider
            </label>

            <input
              name="insuranceProvider"
              value={claim.insuranceProvider}
              onChange={handleChange}
              placeholder="Star Health"
              className="w-full p-3 border rounded-lg"
            />

          </div>




          <div>
            <label className="font-semibold">
              Policy Number
            </label>

            <input
              name="policyNumber"
              value={claim.policyNumber}
              onChange={handleChange}
              placeholder="POL12345"
              className="w-full p-3 border rounded-lg"
            />

          </div>




          {/* Financial Details */}


          <div>
            <label className="font-semibold">
              Claim Amount
            </label>

            <input
              type="number"
              name="claimAmount"
              value={claim.claimAmount}
              onChange={handleChange}
              placeholder="500000"
              className="w-full p-3 border rounded-lg"
            />

          </div>



          <div>
            <label className="font-semibold">
              Treatment Cost
            </label>

            <input
              type="number"
              name="treatmentCost"
              value={claim.treatmentCost}
              onChange={handleChange}
              placeholder="450000"
              className="w-full p-3 border rounded-lg"
            />

          </div>





          <div>
            <label className="font-semibold">
              Treatment Type
            </label>

            <select
              name="treatmentType"
              value={claim.treatmentType}
              onChange={handleChange}
              className="w-full p-3 border rounded-lg"
            >

              <option>Select</option>
              <option>Surgery</option>
              <option>ICU</option>
              <option>Emergency</option>
              <option>Regular Treatment</option>

            </select>

          </div>




          <div>
            <label className="font-semibold">
              Document Status
            </label>

            <select
              name="documents"
              value={claim.documents}
              onChange={handleChange}
              className="w-full p-3 border rounded-lg"
            >

              <option>Select</option>
              <option>Complete</option>
              <option>Missing Documents</option>
              <option>Under Verification</option>

            </select>

          </div>




          {/* AI Prediction Inputs */}



          <div>
            <label className="font-semibold">
              Current Claim Status
            </label>


            <select
              name="claimStatus"
              value={claim.claimStatus}
              onChange={handleChange}
              className="w-full p-3 border rounded-lg"
            >

              <option>Submitted</option>
              <option>Under Review</option>
              <option>Pending Documents</option>
              <option>Approved</option>
              <option>Rejected</option>

            </select>


          </div>





          <div>
            <label className="font-semibold">
              Waiting Days
            </label>


            <input
              type="number"
              name="waitingDays"
              value={claim.waitingDays}
              onChange={handleChange}
              placeholder="8"
              className="w-full p-3 border rounded-lg"
            />

          </div>





          <div>
            <label className="font-semibold">
              Previous Claim Delay
            </label>


            <select
              name="previousDelay"
              value={claim.previousDelay}
              onChange={handleChange}
              className="w-full p-3 border rounded-lg"
            >

              <option>Select</option>
              <option>Yes</option>
              <option>No</option>

            </select>


          </div>





          <div>
            <label className="font-semibold">
              Hospital Insurance Communication
            </label>


            <select
              name="communication"
              value={claim.communication}
              onChange={handleChange}
              className="w-full p-3 border rounded-lg"
            >

              <option>Select</option>
              <option>Good</option>
              <option>Average</option>
              <option>Poor</option>

            </select>


          </div>





          <div>
            <label className="font-semibold">
              Claim Complexity
            </label>


            <select
              name="complexity"
              value={claim.complexity}
              onChange={handleChange}
              className="w-full p-3 border rounded-lg"
            >

              <option>Select</option>
              <option>Low</option>
              <option>Medium</option>
              <option>High</option>

            </select>


          </div>
                  <div className="col-span-2 bg-blue-100 p-5 rounded-xl">

            <h2 className="font-bold text-xl mb-3">
              🤖 AI Delay Prediction
            </h2>

            <p>
              Delay Risk:
              {
                claim.documents === "Missing Documents" ||
                claim.complexity === "High" ||
                Number(claim.waitingDays) > 7
                  ? " 🔴 High Risk"
                  : " 🟢 Low Risk"
              }
            </p>

          </div>




          <button

            type="submit"

            className="col-span-2 bg-green-600 text-white p-4 rounded-xl text-lg font-bold hover:bg-green-700"

          >

            📄 Submit Insurance Claim

          </button>



        </form>


      </div>


    </div>

  );

}


export default InsuranceClaim;