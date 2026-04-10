import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import EmiCalculator from "./EmiCalculator";
 
function Navbar() {
  const navigate = useNavigate();
  const [showEmi, setShowEmi] = useState(false);
 
  return (
    <>
      <nav className="navbar navbar-expand-lg navbar-dark bg-primary px-4">
        <span
          className="navbar-brand fw-bold"
          style={{ cursor: "pointer" }}
          onClick={() => navigate("/")}
        >
           HomeLoan Bank
        </span>
 
        <div className="ms-auto d-flex gap-2">
          <button
            className="btn btn-outline-light btn-sm"
            onClick={() => setShowEmi(true)}
          >
            EMI Calculator
          </button>
 
          <button
            className="btn btn-light btn-sm"
            onClick={() => navigate("/apply")}
          >
            Dashboard
          </button>
 
          <button
            className="btn btn-outline-light btn-sm"
            onClick={() => navigate("/login")}
          >
            Login
          </button>
        </div>
      </nav>
 
      {showEmi && <EmiCalculator onClose={() => setShowEmi(false)} />}
    </>
  );
}
 
export default Navbar;
 
 