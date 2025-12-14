import { useState } from "react";
import API from "../api";

export default function Signup() {
  const [form, setForm] = useState({ username: "", email: "", password: "" });

  const signup = async () => {
    await API.post("/auth/signup", form);
    window.location = "/";
  };

  return (
    <div>
      <h2>Signup</h2>
      <input placeholder="Username" onChange={e => setForm({...form, username:e.target.value})} />
      <input placeholder="Email" onChange={e => setForm({...form, email:e.target.value})} />
      <input type="password" placeholder="Password" onChange={e => setForm({...form, password:e.target.value})} />
      <button onClick={signup}>Signup</button>
    </div>
  );
}
