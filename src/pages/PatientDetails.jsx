
import { useState } from "react";

export default function PatientDetails() {
  const [mobile, setMobile] = useState("");
  const [otpSent, setOtpSent] = useState(false);
  const [otp, setOtp] = useState("");
  const [verified, setVerified] = useState(false);
  const [document, setDocument] = useState(null);

  const sendOtp = () => {
    if(mobile.length >= 10) {
      alert("Demo OTP Sent: 123456");
      setOtpSent(true);
    }
  };

  const verifyOtp = () => {
    if(otp === "123456") {
      setVerified(true);
      alert("OTP Verified");
    } else {
      alert("Invalid OTP");
    }
  };

  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold mb-4">Patient Registration</h1>

      <input className="border p-2 w-full mb-3" placeholder="Patient Name" />
      <input className="border p-2 w-full mb-3" placeholder="Address" />

      <input
        className="border p-2 w-full mb-3"
        placeholder="Mobile Number"
        value={mobile}
        onChange={(e)=>setMobile(e.target.value)}
      />

      <button onClick={sendOtp}>Send OTP</button>

      {otpSent && (
        <div>
          <input
            className="border p-2 w-full my-3"
            placeholder="Enter OTP"
            value={otp}
            onChange={(e)=>setOtp(e.target.value)}
          />
          <button onClick={verifyOtp}>Verify OTP</button>
        </div>
      )}

      <div className="mt-4">
        <input type="file" onChange={(e)=>setDocument(e.target.files[0])} />
      </div>

      <div className="mt-4">
        Insurance Status:
        {verified && document ? " Verified ✅" : " Pending ⏳"}
      </div>
    </div>
  );
}
