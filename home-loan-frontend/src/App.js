import { BrowserRouter, Routes, Route } from "react-router-dom";
 
import Navbar from "./components/Navbar";
import HomePage from "./components/HomePage";
import LoginPage from "./components/LoginPage";
import Dashboard from "./components/Dashboard";
import PaymentPage from "./components/PaymentPage";
import HomeLoanIntroPage from "./components/HomeLoanIntroPage";
import AdminDashboard from "./components/AdminDashboard";
import SignupPage from "./components/SignupPage";
import Receipt from "./components/Receipt";
function App() {
  return (
    <BrowserRouter>
      <Navbar />
 
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/apply" element={<Dashboard />} />
        <Route path="/payment" element={<PaymentPage />} />
        <Route path="/home-loan" element={<HomeLoanIntroPage />} />
        <Route path="/admin/dashboard" element={<AdminDashboard />} />
        <Route path="/signup" element={<SignupPage />} />
        <Route path="/receipt" element={<Receipt />} />
 
 
      </Routes>
    </BrowserRouter>
  );
}
 
export default App;
 