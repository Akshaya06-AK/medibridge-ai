import React, { useState } from "react";

function AddPatient() {

  const [patient, setPatient] = useState({
    id: "",
    name: "",
    age: "",
    gender: "",
    phone: "",
    blood: "",
    department: "",
    treatment: "",
    admissionDate: "",
    insurance: "",
    policyNumber: ""
  });

  const handleChange = (e) => {
    setPatient({
      ...patient,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
  e.preventDefault();

  const existingPatients =
    JSON.parse(localStorage.getItem("patients")) || [];

  existingPatients.push(patient);

  localStorage.setItem(
    "patients",
    JSON.stringify(existingPatients)
  );

  alert("Patient Added Successfully ✅");
};

  return (
    <div className="min-h-screen bg-gray-100 p-8">

      <h1 className="text-3xl font-bold text-blue-700 mb-6">
        🏥 Add New Patient
      </h1>


      <div className="bg-white rounded-2xl shadow-lg p-8">

        <form 
          onSubmit={handleSubmit}
          className="grid grid-cols-2 gap-6"
        >


          {/* Patient Information */}

          <div>
            <label className="font-semibold">
              Patient ID
            </label>

            <input
              name="id"
              value={patient.id}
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
              name="name"
              value={patient.name}
              onChange={handleChange}
              placeholder="Enter Name"
              className="w-full p-3 border rounded-lg"
            />
          </div>



          <div>
            <label className="font-semibold">
              Age
            </label>

            <input
              name="age"
              type="number"
              value={patient.age}
              onChange={handleChange}
              placeholder="Age"
              className="w-full p-3 border rounded-lg"
            />
          </div>



          <div>
            <label className="font-semibold">
              Gender
            </label>

            <select
              name="gender"
              value={patient.gender}
              onChange={handleChange}
              className="w-full p-3 border rounded-lg"
            >

              <option>Select</option>
              <option>Male</option>
              <option>Female</option>

            </select>

          </div>




          <div>
            <label className="font-semibold">
              Phone Number
            </label>

            <input
              name="phone"
              value={patient.phone}
              onChange={handleChange}
              placeholder="9876543210"
              className="w-full p-3 border rounded-lg"
            />

          </div>



          <div>
            <label className="font-semibold">
              Blood Group
            </label>

            <select
              name="blood"
              value={patient.blood}
              onChange={handleChange}
              className="w-full p-3 border rounded-lg"
            >

              <option>Select</option>
              <option>A+</option>
              <option>A-</option>
              <option>B+</option>
              <option>B-</option>
              <option>O+</option>
              <option>O-</option>

            </select>

          </div>




          {/* Treatment Details */}


          <div>
            <label className="font-semibold">
              Department
            </label>

            <select
              name="department"
              value={patient.department}
              onChange={handleChange}
              className="w-full p-3 border rounded-lg"
            >

              <option>Select Department</option>
              <option>Cardiology</option>
              <option>Neurology</option>
              <option>Orthopedics</option>
              <option>Emergency</option>
              <option>General Medicine</option>

            </select>

          </div>



          <div>
            <label className="font-semibold">
              Treatment Type
            </label>


            <select
              name="treatment"
              value={patient.treatment}
              onChange={handleChange}
              className="w-full p-3 border rounded-lg"
            >

              <option>Select</option>
              <option>Surgery</option>
              <option>ICU Care</option>
              <option>Emergency Care</option>
              <option>Regular Treatment</option>

            </select>

          </div>




          <div>
            <label className="font-semibold">
              Admission Date
            </label>

            <input
              type="date"
              name="admissionDate"
              value={patient.admissionDate}
              onChange={handleChange}
              className="w-full p-3 border rounded-lg"
            />

          </div>



          {/* Insurance Details */}


          <div>
            <label className="font-semibold">
              Insurance Provider
            </label>

            <input
              name="insurance"
              value={patient.insurance}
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
              value={patient.policyNumber}
              onChange={handleChange}
              placeholder="POL123456"
              className="w-full p-3 border rounded-lg"
            />

          </div>



          <button
            type="submit"
            className="col-span-2 bg-blue-600 text-white p-4 rounded-xl text-lg font-bold hover:bg-blue-700"
          >

            ➕ Add Patient

          </button>


        </form>

      </div>

    </div>
  );
}


export default AddPatient;
