// src/components/ContentAssets.js
import React from "react";
import {  Row, Col } from "react-bootstrap";
import FieldRenderer from "./FieldRenderer";

const fields = [
  {
    label: "Menu Link",
    type: "text",
    placeholder: "Enter menu link",
    name: "menu_link",
    required: true,
  },
  {
    label: "Reservation Link",
    type: "text",
    placeholder: "Enter reservation link",
    name: "reservation_link",
    required: true,
  },
  {
    label: "Online Ordering Link",
    type: "text",
    placeholder: "Enter ordering link",
    name: "online_ordering_link",
    required: true,
  },
  {
    label: "About Us",
    type: "text",
    placeholder: "Enter About us",
    name: "about_us",
    required: true,
  },
  { 
    label: "Menu Upload", 
    type: "file", 
    name: "menu_images", 
    required: true 
  },
];

const ContentAssets = ({ formData, handleChange }) => {
  return (
    <>
      <h3>Content & Assets</h3>
      <Row>
        {fields.map((field, index) => (
          <Col
            md={
              field.type === "file" ? 12 : 6
            }
            key={index}
          >
            <FieldRenderer field={field} formData={formData} handleChange={handleChange} />
          </Col>
        ))}
      </Row>
    </>
  );
};

export default ContentAssets;
