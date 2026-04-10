import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";
 
function AdminDashboard() {
  const [loans, setLoans] = useState([]);
  const navigate = useNavigate();
 
  useEffect(() => {
    api
      .get("/admin/loan/pending")
      .then((res) => setLoans(res.data))
      .catch((err) => {
        if (err.response?.status === 401 || err.response?.status === 403) {
          alert(" Admin access required. Please login again.");
          navigate("/login");
        }
      });
  }, [navigate]);
 
  const approveLoan = (id) => {
    api.post(`/admin/loan/approve/${id}`).then(() => {
      alert(" Loan Approved");
      setLoans(loans.filter((loan) => loan.id !== id));
    });
  };
 
  const rejectLoan = (id) => {
    if (!window.confirm("Are you sure you want to reject this loan?")) return;
 
    api.post(`/admin/loan/reject/${id}`).then(() => {
      alert(" Loan Rejected");
      setLoans(loans.filter((loan) => loan.id !== id));
    });
  };
 
  return (
    <div className="container mt-4">
      <h3 className="mb-3">Pending Loan Applications</h3>
 
      {loans.length === 0 ? (
        <div className="alert alert-info">
           No pending loan applications
        </div>
      ) : (
        <table className="table table-bordered align-middle">
          <thead className="table-dark">
            <tr>
              <th>ID</th>
              <th>User ID</th>
              <th>Salary</th>
              <th>Eligibility</th>
              <th>Requested Amount</th>
              <th>Tenure (Years)</th>
              <th>Property Document</th>
              <th>Action</th>
            </tr>
          </thead>
 
          <tbody>
            {loans.map((loan) => {
              const eligibility = loan.salary * 50;
 
              return (
                <tr key={loan.id}>
                  <td>{loan.id}</td>
                  <td>{loan.userId}</td>
                  <td>₹ {loan.salary}</td>
                  <td>₹ {eligibility}</td>
 
                  <td>
                    <span
                      className={
                        loan.requestedAmount > eligibility
                          ? "text-danger fw-bold"
                          : "text-success fw-bold"
                      }
                    >
                      ₹ {loan.requestedAmount}
                    </span>
                  </td>
 
                  <td>{loan.tenure}</td>
 
                  <td>
                    {loan.documentPath ? (
                      <a
                        href={`http://localhost:8080/${loan.documentPath.replace(
                          "uploads/",
                          ""
                        )}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn btn-outline-primary btn-sm"
                      >
                        View Document
                      </a>
                    ) : (
                      <span className="text-muted">Not Uploaded</span>
                    )}
                  </td>
 
                  <td className="d-flex gap-2">
                    <button
                      className="btn btn-success btn-sm"
                      onClick={() => approveLoan(loan.id)}
                    >
                      Approve
                    </button>
 
                    <button
                      className="btn btn-danger btn-sm"
                      onClick={() => rejectLoan(loan.id)}
                    >
                      Reject
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      )}
    </div>
  );
}
 
export default AdminDashboard;
 