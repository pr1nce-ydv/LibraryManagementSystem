import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import "../Style/StudentDetails.css";
import { FaUser, FaSpinner } from "react-icons/fa";

function StudentDetails() {
  const { rollNo } = useParams();
  const navigate = useNavigate();
  const [student, setStudent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchStudentDetails = async () => {
      try {
        if (!rollNo) return;

        const response = await axios.get(
          `http://localhost:3000/students/studentdetails/${rollNo}`,{
            headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
          }
        );
        setStudent(response.data);
        setLoading(false);
      } catch (err) {
        console.error("Error fetching student details:", err);
        setError(err.message);
        setLoading(false);
      }
    };

    fetchStudentDetails();
  }, [rollNo]);

  if (loading) {
    return (
      <div className="studentdetails-container">
        <div className="studentdetails-loading">
          <FaSpinner className="studentdetails-spinner" />
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="studentdetails-container">
        <div className="studentdetails-error">
          <p className="studentdetails-error-title">
            Error loading student details
          </p>
          <p className="studentdetails-error-message">{error}</p>
        </div>
      </div>
    );
  }

  if (!student) {
    return (
      <div className="studentdetails-container">
        <div className="studentdetails-not-found">No Student Found</div>
      </div>
    );
  }
  const handleDelete = async () => {
    if (!window.confirm("Are you sure you want to delete this student?")) {
      return;
    }

    try {
      await axios.delete(`http://localhost:3000/students/deletestudent`, {
        data: { rollNo: student.RollNo },
        headers: { Authorization: `Bearer ${localStorage.getItem('token')}` },
      });
      alert("Student deleted successfully");
      navigate(-1);
    } catch (error) {
      console.error("Error deleting student:", error);
      alert("Failed to delete student");
    }
  };

  return (
    <div className="studentdetails-container">
      <div className="studentdetails-card">
        <div className="studentdetails-title">Student Details</div>
        {/* Header with Image + Name */}
        <div className="studentdetails-header">
          {student.Image ? (
            <img
              src={student.Image}
              alt={student.Name}
              className="studentdetails-image"
            />
          ) : (
            <div className="studentdetails-noimage">
              <FaUser className="studentdetails-user-icon" />
            </div>
          )}
          <h1 className="studentdetails-name">{student.Name}</h1>
          <p className="studentdetails-rollno">Roll No: {student.RollNo}</p>
        </div>

        {/* Info Section */}
        <div className="studentdetails-info">
          <div className="studentdetails-info-item">
            <span className="studentdetails-label">Semester:</span>
            <span className="studentdetails-value">{student.Semester}</span>
          </div>
          <div className="studentdetails-info-item">
            <span className="studentdetails-label">Branch:</span>
            <span className="studentdetails-value">{student.Branch}</span>
          </div>
          <div className="studentdetails-info-item">
            <span className="studentdetails-label">Contact:</span>
            <span className="studentdetails-value">{student.Contact}</span>
          </div>
        </div>

        {/* Buttons Row */}
        <div className="studentdetails-actions">
          <button
            onClick={() => navigate(-1)}
            className="studentdetails-btn back"
          >
            Go Back
          </button>
          <button
            onClick={() => navigate(`/updatestudent/${student.RollNo}`)}
            className="studentdetails-btn update"
          >
            Update
          </button>
          <button
            onClick={ handleDelete}
            className="studentdetails-btn delete"
          >
            Delete
          </button>
        </div>
      </div>
    </div>
  );
}

export default StudentDetails;
