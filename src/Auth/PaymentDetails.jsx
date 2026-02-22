import React from "react";
import "./auth.css";
import logo from "../Assets/Images/logo.png";
import { useNavigate } from "react-router-dom";


const PaymentDetails = () => {
  const navigate = useNavigate();
  

  
  return (
    <div className="bg full-height">
      <img src={logo} className="logo" alt="" />
      
    </div>
  );
};

export default PaymentDetails;
