import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";
 
function LoanSchedule({ loanId }) {
  const [schedule, setSchedule] = useState([]);
  const [prepayAmount, setPrepayAmount] = useState("");
  const navigate = useNavigate();
 
  useEffect(() => {
    api.get(`/loan/schedule/${loanId}`)
      .then(res => setSchedule(res.data))
      .catch(() => alert("Failed to load repayment schedule"));
  }, [loanId]);
 
  const getCurrentEmi = () => {
    const pending = schedule.find(row => row.status === "PENDING");
    return pending ? pending.emi : null;
  };
 
  const getOutstanding = () => {
    const pending = schedule.find(row => row.status === "PENDING");
    return pending ? pending.outstanding : null;
  };
 
  const goToPayment = (type) => {
    if (type === "PREPAY" && (!prepayAmount || Number(prepayAmount) <= 0)) {
      alert("Enter a valid prepay amount");
      return;
    }
 
    navigate("/payment", {
      state: {
        loanId,
        type,
        emi: getCurrentEmi(),          
        outstanding: getOutstanding(),
        amount: type === "PREPAY" ? Number(prepayAmount) : null
      }
    });
  };
 
  const downloadCSV = () => {
    window.location.href =
      `http://localhost:8080/transactions/export/${loanId}`;
  };
 
  return (
    <div className="card p-4 shadow-sm mt-4">
 
      <div className="d-flex justify-content-end gap-2 mb-3">
        <button
          className="btn btn-success"
          onClick={() => goToPayment("EMI")}
        >
          Pay EMI
        </button>
 
        <button
          className="btn btn-info"
          onClick={() => goToPayment("PREPAY")}
        >
          Prepay
        </button>
 
        <button
          className="btn btn-warning"
          onClick={() => goToPayment("FORECLOSE")}
        >
          Foreclose
        </button>
 
        <button
          className="btn btn-outline-primary"
          onClick={downloadCSV}
        >
          Download CSV
        </button>
      </div>
 
      <div className="input-group mb-4" style={{ maxWidth: 400 }}>
        <input
          type="number"
          className="form-control"
          placeholder="Prepay Amount"
          value={prepayAmount}
          onChange={(e) => setPrepayAmount(e.target.value)}
        />
        <button
          className="btn btn-secondary"
          onClick={() => goToPayment("PREPAY")}
        >
          Go
        </button>
      </div>
 
      <h5>Repayment Schedule</h5>
      <table className="table table-bordered mt-3">
        <thead className="table-dark">
          <tr>
            <th>Month</th>
            <th>EMI</th>
            <th>Principal</th>
            <th>Interest</th>
            <th>Outstanding</th>
            <th>Status</th>
            <th>Paid On</th>
          </tr>
        </thead>
        <tbody>
          {schedule.map(row => (
            <tr key={row.id}>
              <td>{row.monthNo}</td>
              <td>₹ {row.emi.toFixed(2)}</td>
              <td>₹ {row.principal.toFixed(2)}</td>
              <td>₹ {row.interest.toFixed(2)}</td>
              <td>₹ {row.outstanding.toFixed(2)}</td>
              <td>
                <span
                  className={
                    row.status === "PAID"
                      ? "badge bg-success"
                      : row.status === "CANCELLED"
                      ? "badge bg-secondary"
                      : "badge bg-warning text-dark"
                  }
                >
                  {row.status}
                </span>
              </td>
              <td>
                {row.paymentDateTime
                  ? new Date(row.paymentDateTime).toLocaleString()
                  : "-"}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
 
    </div>
  );
}
 
export default LoanSchedule;
 