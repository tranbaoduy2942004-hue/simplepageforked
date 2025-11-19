import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Login({ onLogin }) {
  const [creds, setCreds] = useState({});
  const [err, setErr] = useState("");
  const navigate = useNavigate();

  async function login() {
    try {
      const res = await fetch("https://l8x6pp-8080.csb.app/api/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(creds),
      });

      if (res.ok) {
        onLogin({ username: creds.username });
        navigate("/stats");
      } else {
        setErr("Invalid username or password");
      }
    } catch (e) {
      setErr("Failed to fetch");
    }
  }

  return (
    <div style={{ padding: 20 }}>
      <input
        placeholder="Username"
        onChange={(e) => setCreds({ ...creds, username: e.target.value })}
      />
      <br />
      <input
        placeholder="Password"
        type="password"
        onChange={(e) => setCreds({ ...creds, password: e.target.value })}
      />
      <br />
      <button onClick={login}>Login</button>
      <p style={{ color: "red" }}>{err}</p>
    </div>
  );
}
