import React, {useState, useRef, useEffect} from "react";
import "./auth.css";
import logo from "../Assets/Images/glory.svg";
import { otp } from "../Data/Auth";
import { Link, useNavigate } from "react-router-dom";
import { useFormik } from "formik";
import * as Yup from "yup";
import { Form } from "react-bootstrap";
import axios from "axios";
import { API_URL } from "../config";
const ForgetOtp = () => {
  const navigate = useNavigate();
    const [error, setError] = useState("");
    const [timer, setTimer] = useState(30);
    const [isTimerRunning, setIsTimerRunning] = useState(false);
    const inputRefs = useRef([]);
  
    const validationSchema = Yup.object({
      number1: Yup.string().max(1).required("*"),
      number2: Yup.string().max(1).required("*"),
      number3: Yup.string().max(1).required("*"),
      number4: Yup.string().max(1).required("*"),
    });
  
    const formik = useFormik({
      initialValues: {
        number1: "",
        number2: "",
        number3: "",
        number4: "",
      },
      validationSchema: validationSchema, // Ensure this is defined properly
      onSubmit: async (values) => {
        setError("");
  
        // Combine the entered OTP numbers into a single string
        const otp = `${values.number1}${values.number2}${values.number3}${values.number4}`;
  
        try {
          const response = await axios.post(`${API_URL}/custom/verify_otp/`, {
            otp: otp, // Send OTP in request payload
          });
  if(response){
          console.log(response.data, "OTP Verification Success");
          navigate("/resetpassword");}
        } catch (err) {
          console.error("Error verifying OTP:", err.response?.data || err.message);
          setError(err.response?.data?.message || "Invalid OTP. Please try again.");
        }
      },
    });
  
  
    const handleInputChange = (e, index) => {
      const { value } = e.target;
      formik.handleChange(e);
  
      if (value && index < inputRefs.current.length - 1) {
        inputRefs.current[index + 1].focus();
      }
    };
  
    const handleKeyDown = (e, index) => {
      if (e.key === "Backspace") {
        if (index === inputRefs.current.length - 1 && e.target.value) {
          formik.setFieldValue(`number${index + 1}`, "");
        }
        else if (!e.target.value && index > 0) {
          inputRefs.current[index - 1].focus();
        }
      }
    };
    
  
    const startTimer = () => {
      if (!isTimerRunning) {
        setIsTimerRunning(true);
        setTimer(30);
      }
    };
  
    useEffect(() => {
      if (!isTimerRunning) return;
  
      const interval = setInterval(() => {
        setTimer((prev) => {
          if (prev <= 1) {
            clearInterval(interval);
            setIsTimerRunning(false);
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
      return () => clearInterval(interval);
    }, [isTimerRunning]);
  
    return (
      <div className="bg full-height">
        {otp.map((form) => (
          <div className="screen">
            <div className="d-flex justify-content-center">
              <img src={logo} className="logo" alt="" />
            </div>
            <div className="title mt-3">{form.title.top}</div>
            <p className="description">{form.description}</p>
            {error && <div className="alert alert-danger">{error}</div>}
            <Form
              onSubmit={formik.handleSubmit}
              className={`d-flex flex-column  gap-4`}
            >
              <div className="d-flex gap-4 mx-auto" style={{ width: "270px" }}>
                {form.inputFields.map((field, index) => (
                  <div key={field.name}>
                    <input
                      type={field.type}
                      name={field.name}
                      placeholder={field.placeholder}
                      className={`form-control rounded-3 px-3 py-2 ${
                        formik.touched[field.name] && formik.errors[field.name]
                          ? "border border-danger"
                          : ""
                      }`}
                      ref={(el) => (inputRefs.current[index] = el)}
                      onChange={(e) => handleInputChange(e, index)}
                      onKeyDown={(e) => handleKeyDown(e, index)}
                      onBlur={formik.handleBlur}
                      value={formik.values[field.name]}
                      maxLength={1}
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
                <div className="d-flex align-items-center justify-content-center gap-3">
                  <div className="desp">
                    {isTimerRunning && timer > 0 ? `Resend OTP in ${timer}s` : ""}
                  </div>
                  {!isTimerRunning && (
                    <button
                      type="button"
                      className="resend-btn"
                      onClick={startTimer}
                    >
                      Resend OTP
                    </button>
                  )}
                </div>
              </div>
            </Form>
          </div>
        ))}
      </div>
    );
};

export default ForgetOtp;
