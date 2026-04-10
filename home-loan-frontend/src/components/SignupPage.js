import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";
 
function SignupPage() {
  const navigate = useNavigate();
 
  const [form, setForm] = useState({
    username: "",
    password: "",
    email: "",
    mobileNumber: "",
    age: "",
    gender: ""
  });
 
  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };
 
  const signup = async () => {
    if (
      !form.username ||
      !form.password ||
      !form.email ||
      !form.mobileNumber ||
      !form.age ||
      !form.gender
    ) {
      alert(" All fields are required");
      return;
    }
 
    if (Number(form.age) < 18) {
      alert(" Age must be at least 18");
      return;
    }
 
    if (form.mobileNumber.length !== 10) {
      alert(" Mobile number must be 10 digits");
      return;
    }
 
    try {
      const res = await api.post("/auth/signup", {
        username: form.username,
        password: form.password,
        email: form.email,
        mobileNumber: form.mobileNumber,
        age: Number(form.age),
        gender: form.gender
      });
 
      alert(res.data || " Signup successful. Please login.");
      navigate("/login");
 
    } catch (err) {
      alert(
        err.response?.data ||
        err.response?.data?.error ||
        err.message ||
        "Signup failed"
      );
    }
  };
 
  return (
    <div className="signup-page-bg">
      <div className="container mt-5">
        <div
          className="card p-4 shadow-sm mx-auto"
          style={{ maxWidth: 450 }}
        >
          <h4 className="mb-3 text-center">Sign Up</h4>
 
          <input
            className="form-control mb-2"
            name="username"
            placeholder="Username"
            value={form.username}
            onChange={handleChange}
          />
 
          <input
            type="password"
            className="form-control mb-2"
            name="password"
            placeholder="Password"
            value={form.password}
            onChange={handleChange}
          />
 
          <input
            className="form-control mb-2"
            name="email"
            placeholder="Email"
            value={form.email}
            onChange={handleChange}
          />
 
          <input
            className="form-control mb-2"
            name="mobileNumber"
            placeholder="Phone Number"
            value={form.mobileNumber}
            onChange={handleChange}
          />
 
          <input
            type="number"
            className="form-control mb-2"
            name="age"
            placeholder="Age"
            value={form.age}
            onChange={handleChange}
          />
 
          <select
            className="form-control mb-3"
            name="gender"
            value={form.gender}
            onChange={handleChange}
          >
            <option value="">Select Gender</option>
            <option value="Male">Male</option>
            <option value="Female">Female</option>
            <option value="Other">Other</option>
          </select>
 
          <button
            className="btn btn-success w-100"
            onClick={signup}
          >
            Create Account
          </button>
        </div>
      </div>
    </div>
  );
}
 
export default SignupPage;
 
 