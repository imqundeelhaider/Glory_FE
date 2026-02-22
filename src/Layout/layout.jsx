import React, { Fragment, useState } from "react";
import Sidebar from "./Sidebar";
import Header from "./Header";
import { Outlet } from "react-router-dom";
import "./layout.css";

const Layout = () => {
  return (
    <Fragment>
      <div className="layout-container">
        <div className="sidebar-container">
          <Sidebar />
        </div>
        <div className="main-container">
          <Header />
          <Outlet />
        </div>
      </div>
    </Fragment>
  );
};

export default Layout;
