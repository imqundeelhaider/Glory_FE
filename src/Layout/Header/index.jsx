import React, { useState } from "react";
import "./header.css";
import LeftHeader from "../../Components/LeftHeader";
import RightHeader from "../../Components/RightHeader";
import { RiMenu2Fill } from "react-icons/ri";
import { Offcanvas } from "react-bootstrap";
import Sidebar from "../Sidebar";
import { IoCloseSharp } from "react-icons/io5";

function Header() {
  const [show, setShow] = useState(false);

  const handleClose = () => setShow(false);
  const handleShow = () => setShow(true);

  return (
    <nav className="header">
      <Offcanvas show={show} onHide={handleClose}>
        <div>
          <Sidebar handleClose={handleClose} />
          <span className="close-btn">
            <IoCloseSharp onClick={handleClose} />
          </span>
        </div>
      </Offcanvas>
      <div className="d-flex align-items-center gap-3">
        <button
          className="d-block d-xl-none h1 border-0 bg-transparent text-white"
          onClick={handleShow}
        >
          <RiMenu2Fill />
        </button>
        <LeftHeader />
      </div>
      <div className="d-none d-md-block">
        <RightHeader />
      </div>
    </nav>
  );
}

export default Header;
