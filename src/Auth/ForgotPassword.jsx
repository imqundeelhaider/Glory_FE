import React, {useState} from "react";
import "./auth.css";
import logo from "../Assets/Images/glory.svg";
import { forgotPassword } from "../Data/Auth";
import { Link, useNavigate } from "react-router-dom";
import { useFormik } from "formik";
import * as Yup from "yup";
import { Form } from "react-bootstrap";
import axios from "axios";
import { API_URL } from "../config";
const ForgotPassword = () => {
  const navigate = useNavigate();
  const [error, setError] = useState("");
  const validationSchema = Yup.object({
    email: Yup.string()
      .email("Invalid email address")
      .required("Email is required"),
  });

  const formik = useFormik({
    initialValues: {
      email: "",
    },
    validationSchema: validationSchema,
    onSubmit: async (values) => {
      setError("");
      
            const payload = {
              email: values.email,
            };
      
            try {
              const response = await axios.post(`${API_URL}/custom/forget-password/`, payload);
              console.log(response, "testing");
              if(response){
                navigate("/forgetotp");
              }
            } catch (err) {
              console.error("Error Details:", err.response?.data || err.message);
              setError(err.response?.data?.message || "Forgot failed. Try again.");
            }
          },
  });
  return (
    <div className="bg full-height">
      {forgotPassword.map((form) => (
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
          {error && <div className="alert alert-danger">{error}</div>}
          <Form
            onSubmit={formik.handleSubmit}
            className={`d-flex flex-column gap-4`}
          >
            {form.inputFields.map((field) => (
              <div className={`d-flex flex-column gap-3`}>
                <div>
                  <div
                    className={`form-control d-flex gap-3 rounded-4 py-2 ${
                      formik.touched[field.name] && formik.errors[field.name]
                        ? "border border-danger"
                        : ""
                    }`}
                  >
                    <span>{field.icon}</span>
                    <input
                      type={field.type}
                      name={field.name}
                      placeholder={field.placeholder}
                      className="outline-0 border-0 w-100"
                      onChange={formik.handleChange}
                      onBlur={formik.handleBlur}
                      value={formik.values[field.name]}
                    />
                  </div>
                  {formik.touched[field.name] && formik.errors[field.name] ? (
                    <span className="text-danger">
                      {formik.errors[field.name]}
                    </span>
                  ) : null}
                </div>
              </div>
            ))}

            <div className="d-flex flex-column gap-3">
              {form.forgotLink && (
                <Link to={form.forgotLink.path} className="link">
                  {form.forgotLink.name}
                </Link>
              )}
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

export default ForgotPassword;
