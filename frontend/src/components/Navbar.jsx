import { useState, useEffect } from "react";
import { FaBookOpen } from "react-icons/fa";
import "../Style/Navbar.css";

function Navbar() {
  const [currentDate, setCurrentDate] = useState("");

  useEffect(() => {
    const today = new Date();
    const formattedDate = today.toLocaleDateString("en-GB", {
      day: "2-digit",
      month: "long",
      year: "numeric",
    });
    setCurrentDate(formattedDate);
  }, []);

  return (
    <div className="navbar">
      {/* Left: Logo */}
      <div className="nav-left">
        <FaBookOpen className="logo-icon" />
        <h2 className="logo-text">MyLibrary</h2>
      </div>

      {/* Middle: Title */}
      <div className="nav-middle">
        <h1>Library Management System</h1>
      </div>

      {/* Right: Current Date */}
      <div className="nav-right">
        <span>{currentDate}</span>
      </div>
    </div>
  );
}

export default Navbar;
