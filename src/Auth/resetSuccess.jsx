import React from "react";
import "./auth.css";
import { passwordSuccess } from "../Data/Auth";
import { useNavigate } from "react-router-dom";
import logo from "../Assets/Images/logo.png";
const ResetSuccess = () => {
  const navigate = useNavigate();
  const handlenavigate = () => {
    navigate("/login");
  };
  return (
    <div className="bg full-height">
      <img src={logo} className="logo" alt="Logo" />
      {passwordSuccess.map((form) => (
        <div className="screen d-flex flex-column justify-content-center gap-3">
          <div className="title">{form.title.top}</div>
          <div className="d-flex flex-column justify-content-center">
            <span className="icon">{form.icon}</span>
            <p className="description">{form.description}</p>
          </div>
          <button
            type="button"
            className="submit-btn form-control py-2 rounded-4"
            onClick={handlenavigate}
          >
            {form.submitButton}
          </button>
        </div>
      ))}
    </div>
  );
};

export default ResetSuccess;
