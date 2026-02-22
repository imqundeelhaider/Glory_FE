import React, {useState} from "react";
import "./auth.css";
import logo from "../Assets/Images/glory.svg";
import { Link, useNavigate } from "react-router-dom";
import { Form } from "react-bootstrap";
import { useFormik } from "formik";
import * as Yup from "yup";
import { register } from "../Data/Auth";
import axios from "axios";
import { API_URL } from "../config";

const Register = () => {
  const navigate = useNavigate();
  const [error, setError] = useState("");

  // Validation schema
  const validationSchema = Yup.object({
    fname: Yup.string().required("First Name is required"),
    lname: Yup.string().required("Last Name is required"),
    email: Yup.string()
      .email("Invalid email address")
      .required("Email is required"),
    // phonenumber: Yup.string().required("Phone Number is required"),
    password: Yup.string()
      .min(6, "Password must be at least 6 characters")
      .required("Password is required"),
    confirmPassword: Yup.string()
      .oneOf([Yup.ref("password"), null], "Passwords must match")
      .required("Confirm Password is required"),
  });

  // Formik setup
  const formik = useFormik({
    initialValues: {
      fname: "",
      lname: "",
      email: "",
      password: "",
      confirmPassword: "",
    },
    validationSchema: validationSchema,
    onSubmit: async (values) => {
      setError("");

      const payload = {
        first_name: values.fname,
        last_name: values.lname,
        email: values.email,
        password: values.password,
        confirm_password: values.confirmPassword,
      };

      try {
        const response = await axios.post(`${API_URL}/custom/signup/`, payload);
        console.log(response, "testing");
        navigate("/otp");
      } catch (err) {
        console.error("Error Details:", err.response?.data || err.message);
        setError(err.response?.data?.message || "Registration failed. Try again.");
      }
    },
  });
  

  return (
    <div className="bg">
      {register.map((item) => (
        <div className="screen">
          {/* <div className="title">
            {item.title.top}
            <p>
              <span>{item.title.span} </span>
              {item.title.bottom}
            </p>
          </div> */}
          <div className="d-flex justify-content-center">
            <img src={logo} className="logo" alt="Logo" />
          </div>
          <p className="text-center mt-3">{item.description}</p>
          {error && <div className="alert alert-danger">{error}</div>}
          <Form
            onSubmit={formik.handleSubmit}
            className="d-flex flex-column gap-4"
          >
            <div className="d-flex flex-column gap-3">
              {item.inputFields.map((field) => (
                <div key={field.name}>
                  <input
                    type={field.type}
                    name={field.name}
                    placeholder={field.placeholder}
                    className={`form-control d-flex gap-3 rounded-4 py-2 ${
                      formik.touched[field.name] && formik.errors[field.name]
                        ? "border border-danger"
                        : ""
                    }`}
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                    value={formik.values[field.name]}
                  />
                  {formik.touched[field.name] && formik.errors[field.name] && (
                    <span className="text-danger">
                      {formik.errors[field.name]}
                    </span>
                  )}
                </div>
              ))}
            </div>
            <div className="d-flex flex-column gap-3">
              <button
                type="submit"
                className="submit-btn form-control rounded-3 py-2"
              >
                {item.submitButton}
              </button>
              <p className="desp">
                {item.bottomLine.title}{" "}
                <Link to={item.bottomLine.link.path} className="link">
                  {item.bottomLine.link.name}
                </Link>
              </p>
            </div>
          </Form>
        </div>
      ))}
    </div>
  );
};

export default Register;
