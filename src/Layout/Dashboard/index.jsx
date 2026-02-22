import React, { Fragment } from "react";
import { Container} from "react-bootstrap";
import { Link } from "react-router-dom";
import "./Dashboard.css";
import Progress from "../../Assets/Images/progress.svg";

const Dashboard = () => {
  return (
    <Fragment>
      <Container>
        <div className="d-flex align-items-center gap-3">
          <div className="dashboard-title">
            <p className="title">30%</p>
            <p className="title">of your profile Complete</p>
          </div>
          <div className="d-flex flex-column gap-4">
            <div>
              <img src={Progress} alt="" />
            </div>
            <Link to="/profile">
              <button className="dashboard-btn">Complete Profile</button>
            </Link>
          </div>
        </div>
      </Container>
    </Fragment>
  );
};
export default Dashboard;