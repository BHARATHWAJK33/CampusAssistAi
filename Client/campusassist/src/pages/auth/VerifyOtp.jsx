import axios from "axios";
import { useState } from "react";

export default function VerifyOtp() {
  const [email, setEmail] = useState("");
  const [otp, setOtp] = useState("");

  const verify = async () => {
    await axios.post("http://localhost:5000/api/auth/verify-otp", { email, otp });
    alert("Email verified. Login now.");
  };

  return (
    <>
      <input placeholder="Email" onChange={e=>setEmail(e.target.value)}/>
      <input placeholder="OTP" onChange={e=>setOtp(e.target.value)}/>
      <button onClick={verify}>Verify</button>
    </>
  );
}
