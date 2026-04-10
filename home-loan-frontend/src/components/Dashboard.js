import { useEffect, useState } from "react";
import api from "../services/api";
import ApplyLoan from "./ApplyLoan";
import LoanSchedule from "./LoanSchedule";
 
function Dashboard() {
  const [approvedLoan, setApprovedLoan] = useState(null);
  const [closedLoan, setClosedLoan] = useState(null);
  const [pending, setPending] = useState(false);
  const [rejected, setRejected] = useState(false);
  const [loading, setLoading] = useState(true);
 
  const userId = Number(localStorage.getItem("userId"));
 
  useEffect(() => {
    if (!userId) {
      setLoading(false);
      return;
    }
 
    const fetchLoanState = async () => {
      try {
        const approvedRes = await api.get(`/loan/approved/${userId}`);
        if (approvedRes.data) {
          setApprovedLoan(approvedRes.data);
          return;
        }
 
        const closedRes = await api.get(`/loan/closed/${userId}`);
        if (closedRes.data) {
          setClosedLoan(closedRes.data);
          return;
        }
 
        const rejectedRes = await api.get(`/user/loan/rejected/${userId}`);
        if (rejectedRes.data === true) {
          setRejected(true);
          return;
        }
 
        const statusRes = await api.get(`/user/loan/status/${userId}`);
        if (statusRes.data === "PENDING") {
          setPending(true);
        }
 
      } catch (err) {
        console.error("Error fetching loan state", err);
      } finally {
        setLoading(false);
      }
    };
 
    fetchLoanState();
  }, [userId]);
 
  if (loading) {
    return (
      <div className="container mt-5 text-center">
        Loading...
      </div>
    );
  }
 
  if (approvedLoan) {
    return (
      <div className="container mt-4">
        <div className="alert alert-success">
          <strong>Loan Approved!</strong><br />
          Your home loan is active.
        </div>
 
        <LoanSchedule loanId={approvedLoan.id} />
      </div>
    );
  }
 
  if (pending) {
    return (
      <div className="container mt-5 text-center">
        <div className="alert alert-info">
           <strong>Loan application submitted.</strong><br />
          Waiting for admin approval.
        </div>
      </div>
    );
  }
 
  if (rejected) {
    return (
      <div className="container mt-5 text-center">
        <div className="alert alert-danger">
           <strong>Loan Application Rejected</strong><br />
          Please review eligibility and apply again after some time.
        </div>
      </div>
    );
  }
 
  if (closedLoan) {
    return (
      <div className="container mt-5 text-center">
        <div className="alert alert-secondary">
           <strong>Loan Closed Successfully</strong><br />
          Your loan has been foreclosed.
        </div>
 
        <button
          className="btn btn-outline-primary"
          onClick={() =>
            window.location.href =
            `http://localhost:8080/transactions/export/${closedLoan.id}`
          }
        >
          Download Loan Statement (CSV)
        </button>
      </div>
    );
  }
 
  return (
    <div className="container mt-4">
      <div className="row align-items-center">
 
        <div className="col-md-6 mb-3">
          <img
            src="https://images.unsplash.com/photo-1570129477492-45c003edd2be?auto=format&fit=crop&w=1200&q=80"
            alt="Home Loan"
            className="img-fluid rounded shadow"
            style={{ height: "420px", width: "100%", objectFit: "cover" }}
          />
        </div>
 
        <div className="col-md-6">
          <h2 className="fw-bold">Apply for a Home Loan</h2>
          <p className="text-muted">
            Get approved loans at just 7% interest with flexible EMI options.
          </p>
 
          <ApplyLoan onApplied={() => setPending(true)} />
        </div>
 
      </div>
    </div>
  );
}
 
export default Dashboard;
 
 