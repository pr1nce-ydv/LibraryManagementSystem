import { Link } from "react-router-dom";
import { useState, useEffect } from "react";
import { CiLogout } from "react-icons/ci";
import {
  FaUserGraduate,
  FaBook,
  FaExchangeAlt,
  FaBookReader,
  FaHistory,
  FaBookMedical,
  FaUserCircle,
} from "react-icons/fa";
import { GiReturnArrow } from "react-icons/gi";
import "../Style/Sidebar.css";

function Sidebar({ children }) {
  const [isOpen, setIsOpen] = useState(false); // default closed
  const [showAccountMenu, setShowAccountMenu] = useState(false);
  const [adminName, setAdminName] = useState("Admin");

  useEffect(() => {
    const name = localStorage.getItem("adminName");
    if (name) setAdminName(name);
  }, []);

  // sidebar open on hover
  const handleMouseEnter = () => setIsOpen(true);
  const handleMouseLeave = () => setIsOpen(false);

  return (
    <div className="layout">
      {/* Sidebar */}
      <div
        className={`sidebar ${isOpen ? "open" : "closed"}`}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
      >
        <div className="sidebar-links">
          <Link to="AddStudent" className="sidebar-link">
            <FaUserGraduate className="icon" />
            <span className={`link-text ${isOpen ? "open" : "closed"}`}>Add Students</span>
          </Link>

          <Link to="ViewStudent" className="sidebar-link">
            <FaBookReader className="icon" />
            <span className={`link-text ${isOpen ? "open" : "closed"}`}>View Students</span>
          </Link>

          <Link to="AddBook" className="sidebar-link">
            <FaBookMedical className="icon" />
            <span className={`link-text ${isOpen ? "open" : "closed"}`}>Add Books</span>
          </Link>

          <Link to="ViewBook" className="sidebar-link">
            <FaBook className="icon" />
            <span className={`link-text ${isOpen ? "open" : "closed"}`}>View Books</span>
          </Link>

          <Link to="BookIssue" className="sidebar-link">
            <FaExchangeAlt className="icon" />
            <span className={`link-text ${isOpen ? "open" : "closed"}`}>Book Issue</span>
          </Link>

          <Link to="BookReturn" className="sidebar-link">
            <GiReturnArrow className="icon" />
            <span className={`link-text ${isOpen ? "open" : "closed"}`}>Book Return</span>
          </Link>

          <Link to="BookHistory" className="sidebar-link">
            <FaHistory className="icon" />
            <span className={`link-text ${isOpen ? "open" : "closed"}`}>Book History</span>
          </Link>
        </div>
       
          {/* Account dropdown at bottom */}
          <div className="sidebar-bottom">
            <div className="account-section">
              <button
                className="sidebar-account-btn"
                onClick={() => setShowAccountMenu(!showAccountMenu)}
              >
                <FaUserCircle className="account-icon" />
                {isOpen && <span className="account-text">Account</span>}
                {isOpen && (
                  <span className={`arrow ${showAccountMenu ? "up" : "down"}`}></span>
                )}
              </button>

              <div className={`account-dropdown ${showAccountMenu ? "show" : ""}`}>
                <p className="account-name">{adminName}</p>
                <button
                  className="sidebar-logout-btn"
                  onClick={() => {
                    localStorage.removeItem("token");
                    localStorage.removeItem("adminName");
                    window.location.href = "/login";
                  }}
                >
                  <CiLogout className="logout-icon" />
                  <span className="logout-text">Logout</span>
                </button>
              </div>
            </div>
          </div>
      </div>

      {/* Main Content */}
      <main className={`content ${isOpen ? "shrink" : "expand"}`}>
        {children}
      </main>
    </div>
  );
}

export default Sidebar;
