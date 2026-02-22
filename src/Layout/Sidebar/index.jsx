import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom"; // Import useLocation hook
import "./sidebar.css";
import logo from "../../Assets/Images/glory.svg";
import { sidebarMenus } from "../../Data/Sidebar/menu";
import { MdLogout } from "react-icons/md";

const Sidebar = ({ handleClose }) => {
  const location = useLocation(); // Get the current location

  const [openSubMenus, setOpenSubMenus] = useState({});

  const toggleSubMenu = (title) => {
    setOpenSubMenus((prev) => ({
      ...prev,
      [title]: !prev[title],
    }));
  };

  return (
    <nav className="sidebar">
      <Link to="/dashboard" className="sidebar-logo" onClick={handleClose}>
        <img src={logo} alt="Logo" />
      </Link>

      {sidebarMenus.map((sidebarMenu) => (
        <div className="sidebar-menus" key={sidebarMenu.title}>
          <h6 className="title">{sidebarMenu.title}</h6>

          {sidebarMenu.menus.map((menu) => (
            menu.type === "sub" ? (
              <div key={menu.name}>
                <div
                  className={`menu`}
                  onClick={() => toggleSubMenu(menu.name)}
                >
                  <span className="icon">{menu.icon}</span>
                  <span className="name">{menu.name}</span>
                  <span className="arrow-icon">
                    {openSubMenus[menu.name] ? menu.arrowUp : menu.arrowDown}
                  </span>
                </div>
                {openSubMenus[menu.name] && (
                  <div className="sub-menus">
                    {menu.children.map((subMenu) => (
                      <Link
                        key={subMenu.path}
                        to={subMenu.path}
                        className={`sub-menu ${location.pathname === subMenu.path ? 'active' : ''}`} // Add 'active' class dynamically based on current path
                        onClick={handleClose}
                      >
                        <span className="name">{subMenu.name}</span>
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ) : (
              <Link
                key={menu.path}
                to={menu.path}
                className={`menu ${location.pathname === menu.path ? 'active' : ''}`} // Add 'active' class dynamically based on current path
                onClick={handleClose}
              >
                <span className="icon">{menu.icon}</span>
                <span className="name">{menu.name}</span>
              </Link>
            )
          ))}
        </div>
      ))}
      <Link to="/logout" className="logout-btn" onClick={handleClose}>
        <span className="logout-icon">
          <MdLogout />
        </span>{" "}
        Logout
      </Link>
    </nav>
  );
};

export default Sidebar;
