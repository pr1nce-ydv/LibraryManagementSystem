import React, { useEffect, useState } from "react";
import axios from "axios";
import "../Style/LibraryHome.css";
import { useNavigate } from "react-router-dom";
import LibraryFooter from "./LibraryFooter";
import About from "./LibraryAbout";

function LibraryHome() {
  const navigate = useNavigate();
  const [stats, setStats] = useState({
    totalTitle: 0,
    totalStudents: 0,
    totalQuantity: 0,
    totalBooks: 0,
    availableBooks: 0,
    issuedBooks: 0,
    returnedBooks: 0,
    pendingBooks: 0,
    totalIssuedStudents: 0,
    totalFineCollected: 0,
  });

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const token = localStorage.getItem("token");
        if (!token) {
          navigate("/login");
          return;
        }

        const response = await axios.get("http://localhost:3000/dashboard/stats", {
          headers: { Authorization: `Bearer ${token}` },
        });

        setStats({
          totalBooks: response.data.totalBooks,
          totalStudents: response.data.totalStudents,
          totalTitle: response.data.totalTitle,
          totalQuantity: response.data.totalQuantity,
          issuedBooks: response.data.issuedBooks,
          returnedBooks: response.data.returnedBooks,
          availableBooks:
            response.data.totalBooks - response.data.issuedBooks + response.data.returnedBooks,
          pendingBooks: response.data.issuedBooks - response.data.returnedBooks,
          totalIssuedStudents: response.data.totalIssuedStudents,
          totalFineCollected: response.data.totalFineCollected,
        });
      } catch (error) {
        console.error("Error fetching stats:", error);
        if (error.response && error.response.status === 401) {
          localStorage.removeItem("token");
          navigate("/login", { replace: true });
        }
      }
    };

    fetchStats();

  
  }, [navigate]);

  return (
    <>
    <div className="dashboard">
      <h2 className="title">📊 Library Dashboard</h2>

      <div className="cards">
        <div className="card">Total Students <span>{stats.totalStudents}</span></div>
        <div className="card">Total Titles <span>{stats.totalTitle}</span></div>
        <div className="card">Total Books <span>{stats.totalBooks}</span></div>
        <div className="card">Available Books <span>{stats.availableBooks}</span></div>
        <div className="card">Issued Books <span>{stats.issuedBooks}</span></div>
        <div className="card">Returned Books <span>{stats.returnedBooks}</span></div>
        <div className="card">Pending Books <span>{stats.pendingBooks}</span></div>
        <div className="card">Total Issued Students <span>{stats.totalIssuedStudents}</span></div>
        <div className="card">Total Fine Collected <span>{stats.totalFineCollected}</span></div>
      </div>

      <p className="lms-info">
        Library Management System (LMS) helps in managing students, books, and transactions in a smart way.
      </p>

      <div className="about-section">
        <h3>About</h3>
        <p>{About || "Loading about info..."}</p>
        <About />
      </div>
    </div>
      <LibraryFooter /> 
    </>
  );
}

export default LibraryHome;
