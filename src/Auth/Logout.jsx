import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { API_URL } from "../config";

const Logout = () => {
  const navigate = useNavigate();

  useEffect(() => {
    const logoutUser = async () => {
      try {
        await axios.post(`${API_URL}/custom/logout/`); // Adjust API endpoint as needed

        // Remove user data from localStorage
        localStorage.removeItem("user_id");
        localStorage.removeItem("userName");
        localStorage.removeItem("Facebook");

        // Redirect to login
        navigate("/login");
      } catch (err) {
        console.error("Logout failed:", err.response?.data || err.message);
      }
    };

    logoutUser();
  }, [navigate]);

  return null;
};

export default Logout;
