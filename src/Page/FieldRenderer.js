// src/components/FieldRenderer.js
import React from "react";
import { Form, Row, Col } from "react-bootstrap";
import DropzoneUploader from "./DropzoneUploader";

const FieldRenderer = ({
  field,
  formData,
  handleChange,
  workingHours,
  handleWorkingHoursChange,
}) => {
  // Check for custom type "hours" separately
  if (field.type === "hours") {
    return (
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
                  handleWorkingHoursChange(day, "start", e.target.value)
                }
              />
            </Col>
            <Col md={4}>
              <Form.Control
                type='time'
                value={workingHours[day].end}
                onChange={(e) =>
                  handleWorkingHoursChange(day, "end", e.target.value)
                }
              />
            </Col>
          </Row>
        ))}
      </Row>
    );
  }

  return (
    <Form.Group className='mb-3'>
      <Form.Label>{field.label}</Form.Label>
      {field.type === "select" ? (
        <Form.Select
          name={field.name}
          value={formData[field.name] || ""}
          onChange={(e) => handleChange(e, field.name)}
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
          files={formData[field.name] || []}
          setFiles={(files) =>
            handleChange({ target: { type: "file", files } }, field.name)
          }
        />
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
  );
};

export default FieldRenderer;
