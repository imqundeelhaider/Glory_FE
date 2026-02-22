import React, { useState, useEffect } from "react";
import "./auth.css";
import logo from "../Assets/Images/glory.svg";
import { MdOutlineMailOutline } from "react-icons/md";
import { BiLock } from "react-icons/bi";
import { Link, useNavigate } from "react-router-dom";
import { Form } from "react-bootstrap";
import { GoEyeClosed } from "react-icons/go";
import { useFormik } from "formik";
import * as Yup from "yup";
import { login } from "../Data/Auth";
import axios from "axios";
import { API_URL } from "../config";

const Login = () => {
  const navigate = useNavigate();
  const [show, setShow] = useState(false);
  const [validInputs, setValidInputs] = useState(false);
  const [error, setError] = useState("");

  // Check if the user is already logged in on component mount
  useEffect(() => {
    const userId = localStorage.getItem("user_id");
    if (userId) {
      navigate("/dashboard"); // Redirect to dashboard if user is already logged in
    }
  }, [navigate]);

  const validationSchema = Yup.object({
    email: Yup.string()
      .email("Invalid email address")
      .required("Email is required"),
    password: Yup.string()
      .min(6, "Password must be at least 6 characters")
      .required("Password is required"),
  });

  const formik = useFormik({
    initialValues: {
      email: "",
      password: "",
    },
    validationSchema: validationSchema,
    onSubmit: async (values) => {
      setError("");
      
      const payload = {
        email: values.email,
        password: values.password,
      };

      try {
        const response = await axios.post(`${API_URL}/custom/login/`, payload);
        if (response.data.user_id) {
          // Store session token (or user ID) in localStorage or sessionStorage
          localStorage.setItem("user_id", response.data.user_id);
          localStorage.setItem("userName", response.data.first_name);
          navigate("/dashboard");
        }
      } catch (err) {
        console.error("Error Details:", err.response?.data || err.message);
        setError(err.response?.data?.message || "Login failed. Try again.");
      }
    },
  });

  return (
    <div className="bg full-height">
      {login.map((form) => (
        <div className="screen">
          <div className="d-flex justify-content-center">
            <img src={logo} className="logo" alt="Logo" />
          </div>
          
          <Form onSubmit={formik.handleSubmit} className={`d-flex flex-column gap-4 mt-4`}>
            {error && <div className="alert alert-danger">{error}</div>}
            <div className={`d-flex flex-column gap-3`}>
              {form.inputFields.map((field) => (
                <div key={field.name}>
                  <div
                    className={`form-control d-flex gap-3 rounded-4 py-2 ${
                      formik.touched[field.name] && formik.errors[field.name]
                        ? "border border-danger"
                        : ""
                    }`}
                  >
                    <span>{field.icon}</span>
                    <input
                      type={show ? "text" : field.type}
                      name={field.name}
                      placeholder={field.placeholder}
                      className="outline-0 border-0 w-100"
                      onChange={formik.handleChange}
                      onBlur={formik.handleBlur}
                      value={formik.values[field.name]}
                    />
                    {field.hideIcon && (
                      <span onClick={() => setShow(!show)}>
                        {field.hideIcon}
                      </span>
                    )}
                  </div>
                  {formik.touched[field.name] && formik.errors[field.name] ? (
                    <span className="text-danger">
                      {formik.errors[field.name]}
                    </span>
                  ) : null}
                </div>
              ))}
              <Link to={form.forgotLink.path} className="link">
                {form.forgotLink.name}
              </Link>
            </div>
            {validInputs && (
              <span className="text-danger">Invalid email or password</span>
            )}
            <div className="d-flex flex-column gap-3">
              <button
                type="submit"
                className="submit-btn form-control py-2 rounded-4"
              >
                {form.submitButton}
              </button>
              <p className="desp">
                {form.bottomLine.title}{" "}
                <Link to={form.bottomLine.link.path} className="link">
                  {form.bottomLine.link.name}
                </Link>
              </p>
            </div>
          </Form>
        </div>
      ))}
    </div>
  );
};

export default Login;
