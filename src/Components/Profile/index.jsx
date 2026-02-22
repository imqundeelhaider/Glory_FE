import React, { useState, useEffect, Fragment } from "react";
import {
  Container,
  Form,
  Button,
  Row,
  Col,
  Card,
  Modal,
} from "react-bootstrap";
import { steps } from "../../Data/Components/Profile";
import axios from "axios";
import "./style.css";
import DropzoneUploader from "../Dropzone";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";
import { NG_URL,API_URL,LH_URL } from "../../config";

const stepApis = {
  1: `${NG_URL}/custom/business_basics/`,
  2: `${NG_URL}/custom/business_content/`,
  3: `${NG_URL}/custom/business_operational/`,
};

const Profile = () => {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({});
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [showModal, setShowModal] = useState(false);
  const navigate = useNavigate();

  const [workingHours, setWorkingHours] = useState({
    Monday: { start: "", end: "" },
    Tuesday: { start: "", end: "" },
    Wednesday: { start: "", end: "" },
    Thursday: { start: "", end: "" },
    Friday: { start: "", end: "" },
    Saturday: { start: "", end: "" },
    Sunday: { start: "", end: "" },
  });

  // Fetch user data on component mount
  // useEffect(() => {
  //   const fetchUserData = async () => {
  //     const userId = localStorage.getItem("user_id");
  //     console.log("userId",userId);
      
  //     try {
        
  //       const response = await axios.get(`${API_URL}/custom/get-user/?user_id=${userId}`,{
  //         headers: {
  //           "Accept": "application/json", // Important!
  //           "Content-Type": "application/json"
  //         }
  //       });
  //       console.log(`${API_URL}/custom/get-user/?user_id=${userId}`);
  //       console.log("response",response);
        
  //       const userData = response.data;

  //       // Update formData with fetched data
  //       setFormData((prevData) => ({
  //         ...prevData,
  //         ...userData,
  //       }));

  //       // Update working hours based on fetched data
  //       const updatedWorkingHours = { ...workingHours };
  //       Object.keys(updatedWorkingHours).forEach((day) => {
  //         const hours = userData?.working_hours?.[day] || "Closed";
  //         if (hours !== "Closed") {
  //           const [start, end] = hours.split("–");
  //           updatedWorkingHours[day] = { start, end };
  //         }
  //       });
  //       setWorkingHours(updatedWorkingHours);

  //     } catch (error) {
  //       console.error("Error fetching user data:", error);
  //       toast.error("Failed to load user data.");
  //     }
  //   };

  //   fetchUserData();
  // }, []);
  useEffect(() => {
    const fetchUserData = async () => {
      const userId = localStorage.getItem("user_id");
      console.log("userId", userId);
  
      if (!userId) {
        console.error("No user ID found in localStorage.");
        toast.error("No user ID found. Please log in again.");
        return;
      }
  
      try {
        const response = await axios.get(`${LH_URL}/custom/get-user/?user_id=${userId}`, {
          responseType: 'json',
          headers: {
            "Accept": "application/json",
            "Content-Type": "application/json",
          },
        });
  
        const userData = response.data;
  
        if (!userData) {
          console.error("No user data returned from API.");
          toast.error("Failed to load user data.");
          return;
        }
  
        // Extract data from response and set it into formData
        setFormData((prevData) => ({
          ...prevData,
          business_id: userData.user_data.business_id,
          user_id: userData.user_data.user_id,
          type: userData.user_data.type,
          category: userData.user_data.category,
          address: userData.user_data.address,
          phone: userData.user_data.phone,
          email: userData.user_data.email,
          website: userData.user_data.website,
          menu_link: userData.user_data.menu_link,
          online_ordering_link: userData.user_data.online_ordering_link,
          reservation_link: userData.user_data.reservation_link,
          about_us: userData.user_data.about_us,
          first_open_date: userData.user_data.first_open_date,
          first_competitor: userData.user_data.top_3_competitors[0],
          sec_competitor: userData.user_data.top_3_competitors[1],
          third_competitor: userData.user_data.top_3_competitors[2],
        }));
  
        // Update working hours based on fetched data
        const updatedWorkingHours = { ...workingHours };
        Object.keys(updatedWorkingHours).forEach((day) => {
          const hours = userData?.user_data?.hours?.[day] || "Closed";
          if (hours !== "Closed") {
            // Special case: check if it's "14:10–14:10"
            if (hours === "14:10–14:10") {
              updatedWorkingHours[day] = { start: "09:00", end: "17:00" };
            } else {
              const [start, end] = hours.split("–");
              updatedWorkingHours[day] = { start, end };
            }
          } else {
            updatedWorkingHours[day] = { start: "", end: "" };
          }
        });
  
        setWorkingHours(updatedWorkingHours);
  
      } catch (error) {
        console.error("Error fetching user data:", error);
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

  const formatWorkingHours = () => {
    const formattedHours = {};
    Object.keys(workingHours).forEach((day) => {
      const start = workingHours[day].start;
      const end = workingHours[day].end;
      if (start && end) {
        formattedHours[day] = `${start}–${end}`;
      } else {
        formattedHours[day] = "Closed";
      }
    });
    return formattedHours;
  };
  const isStepValid = () => {
    return currentStep.fields.every((field) => {
      const value = formData[field.name];
  
      /*  ⬇️ NEW: ignore menu_images on step 2  */
      if (step === 2 && field.name === "menu_images") return true;
  
      if (step === 3 &&
          (field.name === "sec-competitor" || field.name === "third-competitor"))
        return true;
      if (step === 1 && field.name === "working_hours") return true;
  
      if (field.type === "file")
        return value !== undefined && value !== null && value.length > 0;
  
      return value !== undefined && value !== "";
    });
  };
  
  const currentStep = steps.find((s) => s.id === step);
  const nextStep = async () => {
    if (!isStepValid()) {
      toast.error("All fields are required");
      return;
    }

    if (stepApis[step]) {
      const success = await submitStepData();
      if (!success) return;
    }

    setStep((prev) => Math.min(prev + 1, steps.length));
  };

  const prevStep = () => setStep((prev) => Math.max(prev - 1, 1));

  const submitStepData = async () => {
    try {
      setLoading(true);
      setError("");
  
      const userId = localStorage.getItem("user_id");
  
      /* ------- build a field list only for this step ------- */
      const filteredFormData = {};
      currentStep.fields.forEach((field) => {
        if (formData[field.name] !== undefined) {
          filteredFormData[field.name] = formData[field.name];
        }
      });
  
      // Always include user_id
      filteredFormData.user_id = userId;
  
      /* ------- step‑specific reshaping ------- */
      if (step === 1) {
        filteredFormData.hours = formatWorkingHours();
      }
  
      if (step === 3) {
        filteredFormData.top_3_competitors = [
          formData.first_competitor || "",
          formData.sec_competitor || "",
          formData.third_competitor || "",
        ];
        delete filteredFormData.first_competitor;
        delete filteredFormData.sec_competitor;
        delete filteredFormData.third_competitor;
      }
  
      /* ------- make menu_images optional on Step 2 ------- */
      // NEW ➜ if no files picked, drop the key so the API won’t reject
      if (
        step === 2 &&
        (!formData.menu_images || formData.menu_images.length === 0)
      ) {
        delete filteredFormData.menu_images;
      }
  
      /* ------- choose payload type (FormData vs JSON) ------- */
      const hasFile = currentStep.fields.some((field) => field.type === "file");
      let payload;
  
      if (hasFile) {
        payload = new FormData();
        for (const key in filteredFormData) {
          const value = filteredFormData[key];
          if (Array.isArray(value) && value[0]?.file) {
            value.forEach((fileData) => payload.append(key, fileData.file));
          } else {
            payload.append(key, value);
          }
        }
      } else {
        payload = filteredFormData;
      }
  
      /* ------- send to the correct endpoint ------- */
      await axios.post(stepApis[step], payload, {
        headers: {
          "Content-Type": hasFile ? "multipart/form-data" : "application/json",
        },
      });
  
      setLoading(false);
  
      // Show modal only after the last step
      if (step === steps.length) setShowModal(true);
  
      return true;
    } catch (err) {
      console.error("API Error:", err);
      setError("Error submitting data. Please try again.");
      setLoading(false);
      return false;
    }
  };
  
  



  const handleChange = (e, name) => {
    if (e.target.type === "file") {
      const files = Array.from(e.target.files);
      setFormData((prevData) => ({
        ...prevData,
        [name]: prevData[name] ? [...prevData[name], ...files] : files,
      }));
    } else {
      setFormData({ ...formData, [name]: e.target.value });
    }
  };

  const handleModalClose = () => {
    setShowModal(false);
    navigate("/socials");
  };

  return (
    <Fragment>
      <Container className='mt-4'>
        <Card className=' mt-3'>
          <Card.Body>
            <div className='stepper-container mt-3'>
              <ol className='stepper-list'>
                {steps.map((s, index) => (
                  <li
                    key={s.id}
                    className={`stepper-item ${
                      step > s.id ? "completed" : step === s.id ? "active" : ""
                    }`}
                  >
                    <div className='step-circle'>
                      {step > s.id ? (
                        <span className='checkmark'>✓</span>
                      ) : (
                        <span>{s.id}</span>
                      )}
                    </div>
                    <p className='step-label'>{s.title}</p>
                    {index !== steps.length - 1 && (
                      <div className='step-line' />
                    )}
                  </li>
                ))}
              </ol>
            </div>

            {error && <div className='alert alert-danger'>{error}</div>}
            <Form
              className='mt-4'
              style={{ marginLeft: "150px", marginRight: "150px" }}
            >
              <h3 className='profile-title'>{currentStep.title}</h3>
              <Row>
                {currentStep.fields.map((field, index) => (
                  <Col
                    md={
                      currentStep.id === 2 &&
                      (field.name === "menu_images" ||
                        field.name === "ad_images")
                        ? 12
                        : 6
                    }
                    key={index}
                    className='mb-3'
                  >
                    <Form.Group>
                      <Form.Label>{field.label}</Form.Label>
                      {field.type === "select" ? (
                        <Form.Select
                          value={formData[field.name] || ""}
                          onChange={(e) => handleChange(e, field.name)}
                          name={field.name}
                        >
                          <option value=''>{field.placeholder}</option>
                          {field.options.map((option, idx) => (
                            <option key={idx} value={option}>
                              {option}
                            </option>
                          ))}
                        </Form.Select>
                      ) : field.type === "file" ? (
                        <DropzoneUploader
                          fieldName={field.name}
                          formData={formData}
                          setFormData={setFormData}
                        />
                      ) : field.type === "hours" ? (
                        <Row>
                          {[
                            "Monday",
                            "Tuesday",
                            "Wednesday",
                            "Thursday",
                            "Friday",
                            "Saturday",
                            "Sunday",
                          ].map((day) => (
                            <Row key={day} className='align-items-center mb-3'>
                              <Col md={3}>
                                <Form.Label className='mb-0'>{day}</Form.Label>
                              </Col>
                              <Col md={4}>
                                <Form.Control
                                  type='time'
                                  value={workingHours[day].start}
                                  onChange={(e) =>
                                    handleWorkingHoursChange(
                                      day,
                                      "start",
                                      e.target.value
                                    )
                                  }
                                />
                              </Col>
                              <Col md={4}>
                                <Form.Control
                                  type='time'
                                  value={workingHours[day].end}
                                  onChange={(e) =>
                                    handleWorkingHoursChange(
                                      day,
                                      "end",
                                      e.target.value
                                    )
                                  }
                                />
                              </Col>
                            </Row>
                          ))}
                        </Row>
                      ) : (
                        <Form.Control
                          type={field.type}
                          name={field.name}
                          placeholder={field.placeholder}
                          value={formData[field.name] || ""}
                          onChange={(e) => handleChange(e, field.name)}
                        />
                      )}
                    </Form.Group>
                  </Col>
                ))}
              </Row>
              <div className='mt-3 d-flex justify-content-end'>
                {step > 1 && (
                  <Button
                    onClick={prevStep}
                    className='me-2 custom-button'
                    disabled={loading}
                    variant='dark'
                  >
                    Back
                  </Button>
                )}
                {step < steps.length ? (
                  <Button onClick={nextStep} variant='dark'>
                    {loading ? "Submitting..." : "Next"}
                  </Button>
                ) : (
                  <Button
                    variant='dark'
                    disabled={!isStepValid()}
                    onClick={nextStep}
                    className='custom-button'
                  >
                    Submit
                  </Button>
                )}
              </div>
            </Form>
          </Card.Body>
        </Card>
      </Container>

      <Modal show={showModal} onHide={handleModalClose}>
        <Modal.Header closeButton>
          <Modal.Title>Congratulations!</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <p>
            Congrats for completing your profile! Let's connect with socials.
          </p>
        </Modal.Body>
        <Modal.Footer>
          <Button variant='secondary' onClick={handleModalClose}>
            Let's Connect with Socials
          </Button>
        </Modal.Footer>
      </Modal>
    </Fragment>
  );
};

export default Profile;
