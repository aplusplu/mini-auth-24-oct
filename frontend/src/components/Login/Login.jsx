import { useLocalStorage } from "@uidotdev/usehooks";
import jwtDecode from "jwt-decode";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [, setToken] = useLocalStorage("token", null);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch("http://localhost:3042/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      const data = await res.json();

      if (res.ok) {
        toast.success("Login succesfuld");
        setToken(data.token);
        const user = jwtDecode(data.token);
        if (user.role === "admin") navigate("/admin");
        else if (user.role === "editor") navigate("/editor");
        else navigate("/profile");
      } else {
        toast.error(data.message || "Ugyldigt login");
      }
    } catch (err) {
      console.error(err);
      toast.error("Noget gik galt ved login");
    }
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        display: "grid",
        placeItems: "center",
        background: "#111",
        color: "#fff",
      }}
    >
      <form
        onSubmit={handleSubmit}
        style={{ display: "grid", gap: 10, width: 280 }}
      >
        <h2>Login</h2>
        <input
          type="email"
          placeholder="user@mail.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
        <input
          type="password"
          placeholder="1234"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />
        <div style={{ display: "flex", gap: 8 }}>
          <button type="submit">Log ind</button>
          <button
            type="button"
            onClick={() => {
              setEmail("user@mail.com");
              setPassword("1234");
            }}
          >
            Autofill
          </button>
        </div>
      </form>
      <ToastContainer position="top-center" autoClose={2000} />
    </div>
  );
}
