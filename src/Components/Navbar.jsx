import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { MdOutlineMenu } from "react-icons/md";
import { AiFillCloseCircle } from "react-icons/ai";
import logo from "./images/logo.png";
import "./Navbar.css";
import { FaCode } from "react-icons/fa";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 700);

  const menuItems = [
    { path: "/", label: "Home" },
    { path: "/about", label: "About" },
    { path: "/contact", label: "Contact" },
    { path: "/projects", label: "Projects" },
  ];

  const toggleMenu = () => setIsOpen((prev) => !prev);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth <= 700);
      if (window.innerWidth > 700) {
        setIsOpen(false); // reset sidebar when going back to desktop
      }
    };

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <>
      <div className="container-fluid navbarcontainer">
        <div className="navbar">
          <div className="logo">
            <FaCode
              style={{ color: "blue", fontSize: "28px", marginRight: "8px" }}
            />
            <h2>Pavithra</h2>
          </div>
          {!isMobile && (
            <ul>
              {menuItems.map((item) => (
                <li key={item.path}>
                  <Link to={item.path}>{item.label}</Link>
                </li>
              ))}
            </ul>
          )}
        </div>

        {isMobile &&
          (isOpen ? (
            <AiFillCloseCircle
              color="blue"
              className="close"
              onClick={toggleMenu}
            />
          ) : (
            <MdOutlineMenu color="blue" className="menu" onClick={toggleMenu} />
          ))}
      </div>

      {isMobile && (
        <div className={`sidebar ${isOpen ? "show" : ""}`}>
          <ul>
            {menuItems.map((item) => (
              <li key={item.path}>
                <Link to={item.path} onClick={toggleMenu}>
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}
    </>
  );
};

export default Navbar;
