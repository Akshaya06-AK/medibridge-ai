import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { jsPDF } from "jspdf";
import {
  AreaChart,
  Area,
  BarChart,
  Bar,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import "./index.css";

const policyDirectory = {
  "INS-AXA-9081": {
    holder: "Arun Kumar",
    age: 42,
    phone: "+91 98765 43210",
    provider: "MediSecure Health",
    plan: "Gold Family Cover",
    coverage: 500000,
    used: 75000,
    cashless: true,
    network: "Approved Network Hospital",
    relation: "Self",
    policyName: "ARUN KUMAR",
    dob: "1984-02-11",
    aadhaarLast4: "7210",
    memberId: "MBR-AXA-7712",
    eligibleTreatments: ["Emergency", "Accident", "Fracture", "Orthopedics", "Surgery"],
    waitingPeriod: "Completed",
    roomLimit: 5000,
    coPay: "10% above room limit",
    otp: "123456",
  },
  "INS-STAR-2204": {
    holder: "Priya S",
    age: 31,
    phone: "+91 91234 56780",
    provider: "Star Care Insurance",
    plan: "Smart Health Plus",
    coverage: 300000,
    used: 28000,
    cashless: true,
    network: "Preferred Partner",
    relation: "Self",
    policyName: "PRIYA S",
    dob: "1995-09-24",
    aadhaarLast4: "5680",
    memberId: "MBR-STR-2204",
    eligibleTreatments: ["Regular Treatment", "Emergency", "Maternity", "Diagnostics"],
    waitingPeriod: "Maternity waiting period active",
    roomLimit: 3500,
    coPay: "No co-pay",
    otp: "220404",
  },
  "INS-HDFC-7710": {
    holder: "Kavin Raj",
    age: 55,
    phone: "+91 99887 76655",
    provider: "HDFC ERGO Health",
    plan: "Critical Care Shield",
    coverage: 750000,
    used: 125000,
    cashless: true,
    network: "Approved Network Hospital",
    relation: "Self",
    policyName: "KAVIN RAJ",
    dob: "1971-12-05",
    aadhaarLast4: "6655",
    memberId: "MBR-HDF-9044",
    eligibleTreatments: ["Critical Care", "ICU", "Emergency", "Surgery", "Cardiology"],
    waitingPeriod: "Completed",
    roomLimit: 8000,
    coPay: "15% senior citizen co-pay",
    otp: "771000",
  },
};

const phoneDirectory = Object.entries(policyDirectory).reduce((acc, [policyNo, details]) => {
  acc[details.phone.replace(/\D/g, "").slice(-10)] = policyNo;
  return acc;
}, {});

const initialBill = [
  { item: "Emergency Admission", cost: 3500 },
  { item: "Doctor Consultation", cost: 2500 },
  { item: "Lab & Diagnostic Tests", cost: 8400 },
  { item: "Room Charges", cost: 12000 },
  { item: "Medicines", cost: 6200 },
  { item: "Procedure / Treatment", cost: 38000 },
];

const guidance = [
  "Enter insurance number or registered phone number to auto-fetch patient and active policy details.",
  "Generate a hospital bill with diagnosis, admission date, treatment, and cost breakup.",
  "AI validates claim eligibility, missing documents, duplicate bills, and fraud risk.",
  "Send patient OTP consent before insurance verification and approval.",
  "Use One-Click Claim to submit directly from hospital to insurance approval desk.",
  "Track claim status live and download the generated bill or claim summary.",
];

export default function App() {
  const [tab, setTab] = useState("dashboard");
  const [insuranceNo, setInsuranceNo] = useState("INS-AXA-9081");
  const [phoneSearch, setPhoneSearch] = useState("9876543210");
  const [otpInput, setOtpInput] = useState("");
  const [otpSent, setOtpSent] = useState(false);
  const [consentVerified, setConsentVerified] = useState(false);
  const [patient, setPatient] = useState(policyDirectory["INS-AXA-9081"]);
  const [claimStatus, setClaimStatus] = useState("Ready for AI Verification");
  const [claimId, setClaimId] = useState("MB-CLM-2026-001");
  const [billItems, setBillItems] = useState(initialBill);
  const [form, setForm] = useState({
    diagnosis: "Accidental injury with fracture evaluation",
    admissionDate: "2026-06-18",
    doctor: "Dr. Meera Anand",
    department: "Emergency & Orthopedics",
    treatmentType: "Emergency",
    treatment: "X-ray, medication, observation and minor procedure",
    documents: "Aadhaar, insurance card, doctor note, lab report",
  });

  const total = useMemo(() => billItems.reduce((sum, item) => sum + Number(item.cost || 0), 0), [billItems]);
  const availableCover = patient.coverage - patient.used;
  const aiScore = Math.min(98, Math.max(62, Math.round((availableCover / Math.max(total, 1)) * 28 + 65)));
  const treatmentMatch = patient.eligibleTreatments?.some((item) => `${form.treatmentType} ${form.diagnosis} ${form.treatment}`.toLowerCase().includes(item.toLowerCase())) || false;
  const nameMatch = patient.policyName === patient.holder.toUpperCase();
  const coverageOk = total <= availableCover;
  const eligibilityStatus = coverageOk && treatmentMatch && consentVerified ? "Eligible for Fast Approval" : coverageOk && treatmentMatch ? "Eligible - OTP Consent Pending" : "Needs Manual Review";
  const risk = !coverageOk ? "High" : !treatmentMatch || !consentVerified ? "Medium" : form.documents.toLowerCase().includes("lab") ? "Low" : "Medium";

  const chartData = [
    { name: "Manual", time: 72, accuracy: 65 },
    { name: "MediBridge", time: 8, accuracy: 94 },
  ];
  const claimFlow = [
    { name: "Bill", value: 100 },
    { name: "AI Verify", value: 94 },
    { name: "Insurance", value: aiScore },
    { name: "Approval", value: risk === "High" ? 55 : 88 },
  ];

  function loadPolicy() {
    const details = policyDirectory[insuranceNo.trim().toUpperCase()];
    if (!details) {
      setClaimStatus("Policy not found. Try INS-AXA-9081, INS-STAR-2204 or INS-HDFC-7710");
      return;
    }
    setPatient(details);
    setPhoneSearch(details.phone.replace(/\D/g, "").slice(-10));
    setOtpSent(false);
    setConsentVerified(false);
    setOtpInput("");
    setClaimStatus("Patient details auto-fetched successfully");
  }

  function loadPolicyByPhone() {
    const cleanPhone = phoneSearch.replace(/\D/g, "").slice(-10);
    const mappedPolicy = phoneDirectory[cleanPhone];
    if (!mappedPolicy) {
      setClaimStatus("No active policy found for this phone number. Verify phone or use insurance number.");
      return;
    }
    setInsuranceNo(mappedPolicy);
    setPatient(policyDirectory[mappedPolicy]);
    setOtpSent(false);
    setConsentVerified(false);
    setOtpInput("");
    setClaimStatus("Policy found using registered phone number");
  }

  function sendOtp() {
    setOtpSent(true);
    setConsentVerified(false);
    setClaimStatus(`OTP sent to ${patient.phone} for patient consent. Demo OTP: ${patient.otp}`);
  }

  function verifyOtp() {
    if (otpInput.trim() === patient.otp) {
      setConsentVerified(true);
      setClaimStatus("OTP verified. Patient consent captured for insurance verification.");
      return;
    }
    setClaimStatus("Invalid OTP. Approval locked until patient consent is verified.");
  }

  function submitClaim() {
    setClaimId(`MB-CLM-${Date.now().toString().slice(-6)}`);
    setClaimStatus(consentVerified ? "Submitted to insurance desk — cashless approval in progress" : "Draft created. OTP consent required before final insurer approval");
    setTab("workflow");
  }

  function addBillItem() {
    setBillItems([...billItems, { item: "New Charge", cost: 0 }]);
  }

  function updateBill(index, key, value) {
    setBillItems(billItems.map((row, i) => (i === index ? { ...row, [key]: value } : row)));
  }

  function downloadPDF() {
    const doc = new jsPDF();
    doc.setFontSize(20);
    doc.text("MediBridge AI - Hospital Bill & Claim Summary", 14, 18);
    doc.setFontSize(11);
    doc.text(`Claim ID: ${claimId}`, 14, 32);
    doc.text(`Patient: ${patient.holder} | Age: ${patient.age}`, 14, 40);
    doc.text(`Insurance: ${patient.provider} | Policy: ${insuranceNo}`, 14, 48);
    doc.text(`Diagnosis: ${form.diagnosis}`, 14, 56);
    doc.text(`Admission: ${form.admissionDate} | Doctor: ${form.doctor}`, 14, 64);
    let y = 78;
    billItems.forEach((row, idx) => {
      doc.text(`${idx + 1}. ${row.item} - Rs.${row.cost}`, 16, y);
      y += 8;
    });
    doc.setFontSize(14);
    doc.text(`Total Bill: Rs.${total}`, 14, y + 8);
    doc.text(`AI Approval Score: ${aiScore}% | Risk: ${risk}`, 14, y + 18);
    doc.text(`Eligibility: ${eligibilityStatus} | OTP Consent: ${consentVerified ? "Verified" : "Pending"}`, 14, y + 28);
    doc.save("medibridge-ai-claim-summary.pdf");
  }

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div className="brand-orb">MB</div>
        <h1>MediBridge AI</h1>
        <p>Single-click hospital insurance claim automation</p>
        {[
          ["dashboard", "Dashboard"],
          ["claim", "Patient & Bill"],
          ["verify", "AI Verification"],
          ["workflow", "Claim Workflow"],
          ["insurer", "Insurer Portal"],
          ["guide", "Guidance"],
          ["impact", "Impact"],
        ].map(([id, label]) => (
          <button key={id} onClick={() => setTab(id)} className={tab === id ? "active" : ""}>{label}</button>
        ))}
      </aside>

      <main className="main-area">
        <div className="ambient ambient-one" />
        <div className="ambient ambient-two" />

        <header className="topbar glass-card">
          <div>
            <span className="eyebrow">AI Integrated Cashless Claim Platform</span>
            <h2>Hospital bill to insurance approval in one smart workflow</h2>
          </div>
          <button className="primary-btn" onClick={submitClaim}>One-Click Claim</button>
        </header>

        {tab === "dashboard" && (
          <section className="grid-section">
            <motion.div className="hero-card glass-card" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
              <h3>Problem We Solve</h3>
              <h1>Manual insurance claim process is slow, stressful and document-heavy.</h1>
              <p>Patients currently collect bills, wait for approval, submit originals and track verification manually. MediBridge AI connects hospital bill generation, policy verification, AI fraud checks and insurance submission in a single click.</p>
              <div className="hero-actions">
                <button className="primary-btn" onClick={() => setTab("claim")}>Start Claim</button>
                <button className="ghost-btn" onClick={() => setTab("guide")}>View Guidance</button>
              </div>
            </motion.div>
            <div className="stats-grid">
              <Metric title="Claim Time" value="72h → 8m" desc="manual to AI-assisted" />
              <Metric title="AI Score" value={`${aiScore}%`} desc="approval readiness" />
              <Metric title="Coverage" value={`₹${availableCover.toLocaleString("en-IN")}`} desc="available balance" />
              <Metric title="Risk" value={risk} desc="claim verification risk" />
            </div>
            <div className="glass-card chart-card">
              <h3>Manual vs MediBridge</h3>
              <ResponsiveContainer width="100%" height={230}>
                <BarChart data={chartData}><CartesianGrid strokeDasharray="3 3" /><XAxis dataKey="name" /><YAxis /><Tooltip /><Bar dataKey="time" name="Time Hours" /><Bar dataKey="accuracy" name="Accuracy %" /></BarChart>
              </ResponsiveContainer>
            </div>
          </section>
        )}

        {tab === "claim" && (
          <section className="glass-card form-card">
            <h2>Patient Auto-Fetch & Hospital Bill Generator</h2>
            <div className="lookup-grid">
              <div className="input-row">
                <input value={insuranceNo} onChange={(e) => setInsuranceNo(e.target.value)} placeholder="Enter Insurance Number" />
                <button className="primary-btn" onClick={loadPolicy}>Fetch by Policy</button>
              </div>
              <div className="input-row">
                <input value={phoneSearch} onChange={(e) => setPhoneSearch(e.target.value)} placeholder="Enter Registered Phone Number" />
                <button className="ghost-btn" onClick={loadPolicyByPhone}>Find Insurance</button>
              </div>
            </div>
            <div className="patient-card card-3d">
              <h3>{patient.holder}</h3>
              <p>{patient.provider} • {patient.plan}</p>
              <div className="mini-grid">
                <span>Registered Name: <b>{patient.policyName}</b></span><span>Member ID: <b>{patient.memberId}</b></span><span>Age: <b>{patient.age}</b></span><span>Phone: <b>{patient.phone}</b></span><span>Coverage: <b>₹{patient.coverage.toLocaleString("en-IN")}</b></span><span>Available: <b>₹{availableCover.toLocaleString("en-IN")}</b></span><span>Room Limit: <b>₹{patient.roomLimit}</b></span><span>Cashless: <b>{patient.cashless ? "Eligible" : "No"}</b></span>
              </div>
            </div>
            <div className="eligibility-panel">
              <div><span>Eligibility</span><b>{eligibilityStatus}</b></div>
              <div><span>Treatment Match</span><b>{treatmentMatch ? "Matched" : "Not Matched"}</b></div>
              <div><span>Patient Consent</span><b>{consentVerified ? "OTP Verified" : "Pending"}</b></div>
              <div><span>Policy Condition</span><b>{patient.waitingPeriod}</b></div>
            </div>
            <div className="otp-box">
              <button className="ghost-btn" onClick={sendOtp}>Send OTP to Patient</button>
              <input value={otpInput} onChange={(e) => setOtpInput(e.target.value)} placeholder="Enter patient OTP" />
              <button className="primary-btn" onClick={verifyOtp}>Verify OTP</button>
            </div>
            <div className="form-grid">
              {Object.entries(form).map(([key, value]) => (
                <label key={key}>{key.replace(/([A-Z])/g, " $1")}<input value={value} onChange={(e) => setForm({ ...form, [key]: e.target.value })} /></label>
              ))}
            </div>
            <h3>Bill Items</h3>
            {billItems.map((row, idx) => (
              <div className="bill-row" key={idx}>
                <input value={row.item} onChange={(e) => updateBill(idx, "item", e.target.value)} />
                <input type="number" value={row.cost} onChange={(e) => updateBill(idx, "cost", e.target.value)} />
              </div>
            ))}
            <div className="total-bar"><button className="ghost-btn" onClick={addBillItem}>+ Add Charge</button><b>Total: ₹{total.toLocaleString("en-IN")}</b><button className="primary-btn" onClick={submitClaim}>Submit Claim</button></div>
          </section>
        )}

        {tab === "verify" && (
          <section className="grid-section two-col">
            <div className="glass-card card-3d"><h2>AI Claim Verification</h2><div className="score-ring">{aiScore}%</div><p>AI checks registered phone policy, name match, OTP consent, coverage balance, diagnosis-policy match, documents, duplicate bill risk and approval probability.</p><Status label="Policy Active" ok /><Status label="Registered Name Matched" ok={nameMatch} /><Status label="OTP Consent Verified" ok={consentVerified} /><Status label="Treatment Eligibility" ok={treatmentMatch} /><Status label="Coverage Balance" ok={coverageOk} /><Status label="Fraud Risk" ok={risk !== "High"} /></div>
            <div className="glass-card"><h2>Smart Recommendation</h2><p className="recommend">{eligibilityStatus === "Eligible for Fast Approval" ? "Claim is ready for fast cashless approval. Submit directly to insurance desk." : risk === "High" ? "Bill amount is higher than available coverage. Request co-pay confirmation before submission." : "Policy is found and treatment appears valid. Complete OTP consent before insurer approval."}</p><button className="primary-btn" onClick={submitClaim}>Approve & Send</button><button className="ghost-btn" onClick={downloadPDF}>Download Bill PDF</button></div>
          </section>
        )}

        {tab === "workflow" && (
          <section className="glass-card">
            <h2>Live Claim Workflow</h2><p>Claim ID: <b>{claimId}</b> • Status: <b>{claimStatus}</b></p>
            <div className="timeline">
              {["Policy Found", "OTP Consent", "Bill Generated", "AI Eligibility", "Insurer Verification", "Cashless Settlement"].map((step, i) => <div className="timeline-step" key={step}><span>{i + 1}</span><h4>{step}</h4><p>{i < 4 ? "Completed" : "In progress"}</p></div>)}
            </div>
            <ResponsiveContainer width="100%" height={250}><AreaChart data={claimFlow}><CartesianGrid strokeDasharray="3 3" /><XAxis dataKey="name" /><YAxis /><Tooltip /><Area dataKey="value" /></AreaChart></ResponsiveContainer>
          </section>
        )}


        {tab === "insurer" && (
          <section className="glass-card">
            <h2>Insurance Company Verification Portal</h2>
            <p>Insurer can verify hospital bills, patient identity, policy eligibility, OTP consent and AI risk score before approval.</p>
            <div className="insurer-grid">
              <div className="review-card"><span>Claim ID</span><b>{claimId}</b></div>
              <div className="review-card"><span>Patient</span><b>{patient.policyName}</b><small>{patient.phone} • Aadhaar ****{patient.aadhaarLast4}</small></div>
              <div className="review-card"><span>Policy</span><b>{insuranceNo}</b><small>{patient.provider} • {patient.plan}</small></div>
              <div className="review-card"><span>Bill Amount</span><b>₹{total.toLocaleString("en-IN")}</b><small>Available cover ₹{availableCover.toLocaleString("en-IN")}</small></div>
              <div className="review-card"><span>Consent</span><b>{consentVerified ? "Verified" : "Pending"}</b><small>OTP approval required for final action</small></div>
              <div className="review-card"><span>AI Decision</span><b>{eligibilityStatus}</b><small>Risk level: {risk}</small></div>
            </div>
            <div className="approval-actions">
              <button className="primary-btn" disabled={!consentVerified || risk === "High"} onClick={() => setClaimStatus("Insurance approved cashless claim after OTP and AI verification")}>Approve Cashless Claim</button>
              <button className="ghost-btn" onClick={() => setClaimStatus("Insurance requested additional documents from hospital")}>Request Documents</button>
              <button className="ghost-btn" onClick={downloadPDF}>Download Verification Report</button>
            </div>
          </section>
        )}

        {tab === "guide" && (
          <section className="glass-card">
            <h2>In-App Guidance</h2><div className="guide-list">{guidance.map((g, i) => <div className="guide-item" key={g}><span>0{i + 1}</span><p>{g}</p></div>)}</div>
          </section>
        )}

        {tab === "impact" && (
          <section className="grid-section two-col">
            <div className="glass-card"><h2>Key Features</h2>{["Insurance number and phone number based policy search", "Registered name, member ID and coverage auto-fill", "OTP-based patient consent before insurer approval", "AI bill and treatment eligibility verification", "Insurance company verification portal", "Fraud and missing document detection", "Live approval tracking", "PDF claim summary download", "Customer friendly guidance", "3D modern hospital dashboard"].map(x => <p className="feature" key={x}>✓ {x}</p>)}</div>
            <div className="glass-card"><h2>Expected Impact</h2><p className="impact-text">Saves patient time, reduces hospital paperwork, improves claim transparency and helps insurance teams approve genuine claims faster.</p><Metric title="Patients" value="Less stress" desc="no repeated document submission" /><Metric title="Hospitals" value="Faster billing" desc="single digital workflow" /><Metric title="Insurance" value="Better checks" desc="AI verified claims" /></div>
          </section>
        )}
      </main>
    </div>
  );
}

function Metric({ title, value, desc }) {
  return <div className="metric card-3d"><span>{title}</span><strong>{value}</strong><p>{desc}</p></div>;
}

function Status({ label, ok }) {
  return <div className="status"><span>{ok ? "✅" : "⚠️"}</span>{label}</div>;
}
