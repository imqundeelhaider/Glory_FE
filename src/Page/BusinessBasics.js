// src/components/BusinessBasics.js
import React from "react";
import {  Row, Col } from "react-bootstrap";
import FieldRenderer from "./FieldRenderer";

const fields = [
  {
    label: "Business Type",
    type: "select",
    options: ["Retail", "Restaurant", "Service", "Healthcare", "Other"],
    placeholder: "Select business type",
    name: "type",
    required: true,
  },
  {
    label: "Category",
    type: "select",
    options: ["Food", "Technology", "Fashion", "Finance", "Education"],
    placeholder: "Select category",
    name: "category",
    required: true,
  },
  {
    label: "Address",
    type: "text",
    placeholder: "Enter address",
    name: "address",
    required: true,
  },
  {
    label: "Phone",
    type: "text",
    placeholder: "Enter phone number",
    name: "phone",
    required: true,
  },
  {
    label: "Email",
    type: "email",
    placeholder: "Enter email",
    name: "email",
    required: true,
  },
  {
    label: "Website",
    type: "text",
    placeholder: "Enter website URL",
    name: "website",
    required: true,
  },
  {
    label: "Working Hours",
    type: "hours", // custom field
    name: "working_hours",
  },
];

const BusinessBasics = ({
  formData,
  handleChange,
  workingHours,
  handleWorkingHoursChange,
}) => {
  return (
    <>
      <h3>Business Basics</h3>
      <Row>
        {fields.map((field, index) => (
          <Col md={field.type === "hours" ? 12 : 6} key={index}>
            <FieldRenderer
              field={field}
              formData={formData}
              handleChange={handleChange}
              workingHours={workingHours}
              handleWorkingHoursChange={handleWorkingHoursChange}
            />
          </Col>
        ))}
      </Row>
    </>
  );
};

export default BusinessBasics;
