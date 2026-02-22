/* eslint-disable react-hooks/exhaustive-deps */
// src/components/Profile.js
import React, { useState, useEffect, Fragment } from "react";
import { Container, Form, Button, Card, Modal } from "react-bootstrap";
import BusinessBasics from "./BusinessBasics";
import ContentAssets from "./ContentAssets";
import OperationalData from "./OperationalData";
import axios from "axios";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";
import { API_URL } from "../config";
import "./style.css";

const stepApis = {
  1: `${API_URL}/custom/business_basics/`,
  2: `${API_URL}/custom/business_content/`,
  3: `${API_URL}/custom/business_operational/`,
};

const Profile = () => {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({});
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [showModal, setShowModal] = useState(false);
  const [workingHours, setWorkingHours] = useState({
    Monday: { start: "", end: "" },
    Tuesday: { start: "", end: "" },
    Wednesday: { start: "", end: "" },
    Thursday: { start: "", end: "" },
    Friday: { start: "", end: "" },
    Saturday: { start: "", end: "" },
    Sunday: { start: "", end: "" },
  });
  const navigate = useNavigate();

  // Fetch existing data
  useEffect(() => {
    const fetchUserData = async () => {
      const userId = localStorage.getItem("user_id");
      if (!userId) {
        toast.error("No user ID found. Please log in again.");
        return;
      }
      try {
        const response = await axios.get(`${API_URL}/custom/get-user/?user_id=${userId}`);
        const userData = response.data;

        if (!userData) {
          toast.error("Failed to load user data.");
          return;
        }

        setFormData((prev) => ({ ...prev, ...userData }));

        const updatedHours = { ...workingHours };
        Object.keys(updatedHours).forEach((day) => {
          const hours = userData?.working_hours?.[day] || "Closed";
          if (hours !== "Closed") {
            const [start, end] = hours.split("–");
            updatedHours[day] = { start, end };
          }
        });
        setWorkingHours(updatedHours);
      } catch (err) {
        console.error("Error fetching user data:", err);
        toast.error("Failed to load user data.");
      }
    };
    fetchUserData();
  }, []);

  const handleWorkingHoursChange = (day, type, value) => {
    setWorkingHours((prev) => ({
      ...prev,
      [day]: {
        ...prev[day],
        [type]: value,
      },
    }));
  };

  const handleChange = (e, name) => {
    if (e.target.type === "file") {
      const files = Array.from(e.target.files);
      const filesWithPreview = files.map((file) => ({
        file,
        preview: URL.createObjectURL(file),
      }));

      setFormData((prev) => ({
        ...prev,
        [name]: prev[name] ? [...prev[name], ...filesWithPreview] : filesWithPreview,
      }));
    } else {
      setFormData((prev) => ({ ...prev, [name]: e.target.value }));
    }
  };

  const formatWorkingHours = () => {
    const formatted = {};
    Object.keys(workingHours).forEach((day) => {
      const start = workingHours[day].start;
      const end = workingHours[day].end;
      formatted[day] = start && end ? `${start}–${end}` : "Closed";
    });
    return formatted;
  };

  const isStepValid = () => {
    let valid = true;
    if (step === 1) {
      ["type", "category", "address", "phone", "email", "website"].forEach((field) => {
        if (!formData[field]) valid = false;
      });
    } else if (step === 2) {
      ["menu_link", "reservation_link", "online_ordering_link", "about_us", "menu_images"].forEach((field) => {
        if (!formData[field] || (Array.isArray(formData[field]) && formData[field].length === 0)) {
          valid = false;
        }
      });
    } else if (step === 3) {
      if (!formData["first_open_date"] || !formData["first-competitor"]) valid = false;
    }
    return valid;
  };

  const submitStepData = async () => {
    try {
      setLoading(true);
      setError("");
      const userId = localStorage.getItem("user_id");
      const form = new FormData();

      for (const key in formData) {
        if (Array.isArray(formData[key]) && formData[key][0]?.file) {
          formData[key].forEach((fileData) => form.append(key, fileData.file));
        } else {
          form.append(key, formData[key]);
        }
      }

      form.append("user_id", userId);
      const payload = {
        ...formData,
        user_id: userId,
        hours: formatWorkingHours(),
      };

      if (step === 1) {
        await axios.post(stepApis[step], payload, {
          headers: { "Content-Type": "application/json" },
        });
      } else {
        await axios.post(stepApis[step], form, {
          headers: { "Content-Type": "multipart/form-data" },
        });
      }

      setLoading(false);
      return true;
    } catch (err) {
      setError("Error submitting data. Please try again.");
      setLoading(false);
      return false;
    }
  };

  const nextStep = async () => {
    if (!isStepValid()) {
      toast.error("All fields are required.");
      return;
    }
    if (stepApis[step]) {
      const success = await submitStepData();
      if (!success) return;
    }
    if (step < 3) {
      setStep(step + 1);
    } else {
      setShowModal(true);
    }
  };

  const prevStep = () => {
    if (step > 1) setStep(step - 1);
  };

  const handleModalClose = () => {
    setShowModal(false);
    navigate("/socials");
  };

  const renderStepComponent = () => {
    switch (step) {
      case 1:
        return (
          <BusinessBasics
            formData={formData}
            handleChange={handleChange}
            workingHours={workingHours}
            handleWorkingHoursChange={handleWorkingHoursChange}
          />
        );
      case 2:
        return <ContentAssets formData={formData} handleChange={handleChange} />;
      case 3:
        return <OperationalData formData={formData} handleChange={handleChange} />;
      default:
        return null;
    }
  };

  return (
    <Fragment>
      <Container className='mt-4'>
        <Card className='mt-3'>
          <Card.Body>
            <div className='stepper-container mt-3'>
              <ol className='stepper-list'>
                {[{ id: 1, title: "Business Basics" }, { id: 2, title: "Content & Assets" }, { id: 3, title: "Operational Data" }].map((s, index) => (
                  <li
                    key={s.id}
                    className={`stepper-item ${
                      step > s.id ? "completed" : step === s.id ? "active" : ""
                    }`}
                  >
                    <div className='step-circle'>
                      {step > s.id ? <span className='checkmark'>✓</span> : <span>{s.id}</span>}
                    </div>
                    <p className='step-label'>{s.title}</p>
                    {index < 2 && <div className='step-line' />}
                  </li>
                ))}
              </ol>
            </div>

            {error && <div className='alert alert-danger'>{error}</div>}

            <Form className='mt-4' style={{ marginLeft: "150px", marginRight: "150px" }}>
              {renderStepComponent()}
              <div className='mt-3 d-flex justify-content-end'>
                {step > 1 && (
                  <Button onClick={prevStep} className='me-2 custom-button' disabled={loading} variant='dark'>
                    Back
                  </Button>
                )}
                <Button onClick={nextStep} variant='dark' disabled={loading || !isStepValid()}>
                  {loading ? "Submitting..." : step < 3 ? "Next" : "Submit"}
                </Button>
              </div>
            </Form>
          </Card.Body>
        </Card>
      </Container>

      <Modal show={showModal} onHide={handleModalClose}>
        <Modal.Header closeButton>
          <Modal.Title>Congratulations!</Modal.Title>
        </Modal.Header>
        <Modal.Body>Your business profile has been updated successfully.</Modal.Body>
        <Modal.Footer>
          <Button variant='dark' onClick={handleModalClose}>
            Go to Socials
          </Button>
        </Modal.Footer>
      </Modal>
    </Fragment>
  );
};

export default Profile;
