import React from "react";
import "./auth.css";
import logo from "../Assets/Images/logo.png";
import { useNavigate } from "react-router-dom";
import { subscription } from "../Data/Auth";
import { Card, Col, Container, Row } from "react-bootstrap";

const Plans = () => {
  const navigate = useNavigate();

  return (
    <div className="bg">
      <img src={logo} className="logo" alt="" />
      {subscription.map((sub) => (
        <Container>
          <h1 className="title">{sub.title}</h1>
          <p className="description">{sub.description}</p>
          <Row className="gy-4">
            {sub.plans.map((plan) => (
              <Col md={6} lg={4}>
                <Card>
                  <div className="d-flex flex-column align-items-center gap-3">
                    <div className="title">{plan.title}</div>
                    <span className="icon">{plan.icon}</span>
                    <div className="price">{plan.price}</div>
                  </div>
                  <hr />
                  <div className="description">{plan.description}</div>
                  <div className="d-flex flex-column gap-3">
                  <div className="features">
                    {plan.features.map((feature) => (
                      <div className="">
                        <span className="icon">{feature.icon}</span>
                        <span className="name">{feature.name}</span>
                      </div>
                    ))}
                  </div>
                  <div className="d-flex align-items-center justify-content-center">
                    <button
                      className="choose-btn"
                      onClick={() => navigate(plan.button.path)}
                    >
                      {plan.button.name}
                    </button>
                  </div>
                  </div>
                </Card>
              </Col>
            ))}
          </Row>
        </Container>
      ))}
    </div>
  );
};

export default Plans;
