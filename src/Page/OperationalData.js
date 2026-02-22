// src/components/OperationalData.js
import React from "react";
import {  Row, Col } from "react-bootstrap";
import FieldRenderer from "./FieldRenderer";

const fields = [
  {
    label: "First Open Date",
    type: "date",
    name: "first_open_date",
    required: true,
  },
  {
    label: "Top 1st Competitor",
    type: "text",
    placeholder: "Enter 1st competitor",
    name: "first-competitor",
    required: true,
  },
  {
    label: "Top 2nd Competitor",
    type: "text",
    placeholder: "Enter 2nd competitor",
    name: "sec-competitor",
  },
  {
    label: "Top 3rd Competitor",
    type: "text",
    placeholder: "Enter 3rd competitor",
    name: "third-competitor",
  },
];

const OperationalData = ({ formData, handleChange }) => {
  return (
    <>
      <h3>Operational Data</h3>
      <Row>
        {fields.map((field, index) => (
          <Col md={6} key={index}>
            <FieldRenderer field={field} formData={formData} handleChange={handleChange} />
          </Col>
        ))}
      </Row>
    </>
  );
};

export default OperationalData;
