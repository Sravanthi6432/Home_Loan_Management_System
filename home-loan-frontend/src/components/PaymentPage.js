import { useLocation, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import api from "../services/api";
 
function PaymentPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const state = location.state;
 
  const [method, setMethod] = useState("UPI");
  const [upiId, setUpiId] = useState("");
 
  const [cardNumber, setCardNumber] = useState("");
  const [cvv, setCvv] = useState("");
 
  const [emi, setEmi] = useState(null);
  const [outstanding, setOutstanding] = useState(null);
  const [amount, setAmount] = useState("");
 
  useEffect(() => {
    if (!state) {
      navigate("/apply");
      return;
    }
 
    const { loanId } = state;
 
    api.get(`/loan/schedule/${loanId}`)
      .then(res => {
        const pending = res.data.find(r => r.status === "PENDING");
        if (pending) {
          setEmi(pending.emi);
          setOutstanding(pending.outstanding);
        }
      })
      .catch(() => alert("Failed to fetch EMI details"));
 
  }, [state, navigate]);
 
  if (!state) return null;
 
  const { loanId, type } = state;
 
  const handleCardNumberChange = (e) => {
    const digitsOnly = e.target.value.replace(/\D/g, "");
    if (digitsOnly.length <= 16) {
      setCardNumber(digitsOnly);
    }
  };
 
  const validateCardDetails = () => {
    if (cardNumber.length !== 16) {
      alert(" Card number must be exactly 16 digits");
      return false;
    }
 
    if (!cvv || cvv.length !== 3) {
      alert(" CVV must be 3 digits");
      return false;
    }
 
    return true;
  };
 
  const confirmPayment = async () => {
  try {
    if (method === "UPI" && !upiId) {
      alert("Enter UPI ID");
      return;
    }
 
    if (method === "CARD" && !validateCardDetails()) return;
 
    if (type === "EMI" && emi === null) {
      alert("EMI still loading");
      return;
    }
 
    if (type === "FORECLOSE" && outstanding === null) {
      alert("Outstanding still loading");
      return;
    }
 
    if (type === "PREPAY" && (!amount || Number(amount) <= 0)) {
      alert("Enter valid prepay amount");
      return;
    }
 
    if (type === "EMI") {
      await api.post(`/loan/pay-emi/${loanId}`);
    }
 
    if (type === "PREPAY") {
      await api.post(`/loan/prepay/${loanId}`, { amount: Number(amount) });
    }
 
    if (type === "FORECLOSE") {
      await api.post(`/loan/foreclose/${loanId}`);
    }
 
    navigate("/receipt", {
      state: {
        loanId,
        type,
        amount:
          type === "EMI" ? emi :
          type === "PREPAY" ? Number(amount) :
          outstanding,
        method
      }
    });
 
  } catch (err) {
    let msg = "Foreclosure allowed only after 3 EMIs";
 
    if (typeof err.response?.data === "string") {
      msg = err.response.data;
    } else if (err.response?.data?.message) {
      msg = err.response.data.message;
    }
 
    alert(msg);
  }
};
 
  return (
    <div className="container mt-5">
      <h3>Payment</h3>
 
      <p><strong>Payment Type:</strong> {type}</p>
 
      {type === "EMI" && emi !== null && (
        <p>EMI Amount: ₹ {emi}</p>
      )}
 
      {type === "FORECLOSE" && outstanding !== null && (
        <p>Outstanding: ₹ {outstanding}</p>
      )}
 
      {type === "PREPAY" && (
        <input
          className="form-control mb-3"
          placeholder="Enter Prepay Amount"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
        />
      )}
 
      <div className="mb-3">
        <label>
          <input
            type="radio"
            checked={method === "UPI"}
            onChange={() => setMethod("UPI")}
          /> UPI
        </label>
        &nbsp;&nbsp;
        <label>
          <input
            type="radio"
            checked={method === "CARD"}
            onChange={() => setMethod("CARD")}
          /> Card
        </label>
      </div>
 
      {method === "UPI" && (
        <input
          className="form-control mb-3"
          placeholder="Enter UPI ID"
          value={upiId}
          onChange={(e) => setUpiId(e.target.value)}
        />
      )}
 
      {method === "CARD" && (
        <>
          <input
            className="form-control mb-2"
            placeholder="Card Number"
            value={cardNumber}
            onChange={handleCardNumberChange}
          />
          {cardNumber.length >= 4 && (
            <div className="text-muted">
              Card: **** **** **** {cardNumber.slice(-4)}
            </div>
          )}
          <input
            className="form-control mt-2"
            placeholder="CVV"
            type="password"
            onChange={(e) => setCvv(e.target.value)}
          />
        </>
      )}
 
      <button
        className="btn btn-success w-100 mt-3"
        onClick={confirmPayment}
        disabled={
          (type === "EMI" && emi === null) ||
          (type === "FORECLOSE" && outstanding === null)
        }
      >
        Confirm Payment
      </button>
    </div>
  );
}
 
export default PaymentPage;
 