import React, { useState } from "react";
import "./auth.css";
import logo from "../Assets/Images/glory.svg";
import { resetPassword } from "../Data/Auth";
import { useNavigate } from "react-router-dom";
import { useFormik } from "formik";
import * as Yup from "yup";
import { Form } from "react-bootstrap";
import axios from "axios";
import { API_URL } from "../config";
const ResetPassword = () => {
  const navigate = useNavigate();
  const [error, setError] = useState("");
  const [show, setShow] = useState(false);
  const validationSchema = Yup.object({
    password: Yup.string()
      .min(6, "Password must be at least 6 characters")
      .required("Password is required"),
    confirmPassword: Yup.string()
      .oneOf([Yup.ref("password"), null], "Passwords must match")
      .required("Confirm Password is required"),
  });

  const formik = useFormik({
    initialValues: {
      password: "",
      confirmPassword: "",
    },
    validationSchema: validationSchema,
    onSubmit: async (values) => {
      setError("");

      const payload = {
        new_password: values.password,
        confirm_password: values.confirmPassword,
      };

      try {
        const response = await axios.post(`${API_URL}/custom/reset_password/`, payload);
        console.log(response, "testing");
        if (response) {
          navigate("/login");
        }
      } catch (err) {
        console.error("Error Details:", err.response?.data || err.message);
        setError(err.response?.data?.message || "Registration failed. Try again.");
      }
    },
  });
  return (
    <div className="bg full-height">

      {resetPassword.map((form) => (
        <div className="screen">
          <div className="d-flex justify-content-center">
            <img src={logo} className="logo" alt="" />
          </div>
          <div className="title mt-3">
            {form.title.top}
            <p>
              <span>{form.title.span} </span>
              {form.title.bottom}
            </p>
          </div>
          <p className="description">{form.description}</p>
          <Form
            onSubmit={formik.handleSubmit}
            className={`d-flex flex-column gap-4`}
          >
            {error && <div className="alert alert-danger">{error}</div>}
            <div className={`d-flex flex-column gap-3`}>
              {form.inputFields.map((field) => (
                <div>
                  <div
                    className={`form-control d-flex gap-3 rounded-4 py-2 ${formik.touched[field.name] && formik.errors[field.name]
                        ? "border border-danger"
                        : ""
                      }`}
                  >
                    <span>{field.icon}</span>
                    <input
                      type={
                        show && field.name === "confirmPassword"
                          ? "text"
                          : field.type
                      }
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
            </div>
            <div className="d-flex flex-column gap-5">
              <button
                type="submit"
                className="submit-btn form-control py-2 rounded-4"
              >
                {form.submitButton}
              </button>
            </div>
          </Form>
        </div>
      ))}
    </div>
  );
};

export default ResetPassword;
