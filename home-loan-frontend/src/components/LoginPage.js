import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";
 
function LoginPage() {
  const navigate = useNavigate();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
 
  const handleLogin = async (e) => {
    e.preventDefault();
 
    if (!username || !password) {
      alert(" Enter username and password");
      return;
    }
 
    try {
      const res = await api.post("/auth/login", {
        username,
        password,
      });
 
      const user = res.data;
 
      localStorage.removeItem("loanId");
 
      localStorage.setItem("auth", btoa(`${username}:${password}`));
      localStorage.setItem("userId", user.id);
      localStorage.setItem("role", user.role);
      localStorage.setItem("username", user.username);
 
      alert(" Login successful");
 
      if (user.role === "ADMIN") {
        navigate("/admin/dashboard");
      } else {
        navigate("/apply");
      }
    } catch (err) {
      alert(
        err.response?.data?.message ||
        err.response?.data ||
        " Invalid username or password"
      );
    }
  };
 
  return (
    <div className="login-page-bg">
      <div className="login-box shadow-lg">
        <h3 className="text-center mb-4">Login</h3>
 
        <form onSubmit={handleLogin}>
          <input
            className="form-control mb-3"
            placeholder="Username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          />
 
          <input
            className="form-control mb-3"
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
 
          <button type="submit" className="btn btn-primary w-100">
            Login
          </button>
        </form>
      </div>
    </div>
  );
}
 
export default LoginPage;
 