import { useState } from "react";
import { FaBook, FaUser, FaCalendar, FaSearch } from "react-icons/fa";
import axios from "axios";
import "../Style/ReturnBook.css";
import Close from "../components/Close";
function BookReturn() {
  const [formData, setFormData] = useState({
    rollNo: "",
    bookId: "",
  });
  const [returnData, setReturnData] = useState(null);
  const [fine, setFine] = useState(null);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  //Search Book Issue Details
  const fetchIssueDetails = async () => {
    try {
      const res = await axios.get(
        `http://localhost:3000/Operations/BookReturn?rollNo=
        ${formData.rollNo}&bookId=${formData.bookId}`,
        {
          headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
        }
      );
      
      setReturnData(res.data.data);
      setFine(res.data.data.fine || 0);
    } catch (error) {
      console.error(error);
      alert("No record found for this Roll No and Book Id!");
    }
  };

  // Return Book
  const handleReturn = async () => {
    try {
      const res = await axios.put(
        "http://localhost:3000/Operations/BookReturn",
        {
          rollNo: formData.rollNo,
          bookId: formData.bookId,
        }, 
        {
          headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
        },
      );

      alert(res.data.message);
      if (res.data.fine > 0) {
        alert(`Please collect fine of ₹${res.data.fine}`);
      }

      // Reset form
      setReturnData(null);
      setFine(null);
      setFormData({ rollNo: "", bookId: "" });
    } catch (error) {
      console.error(error);
      alert(error.response?.data?.message || "Error returning book");
    }
  };

  return (
    <div className="book-return-container">
      <div className="book-return-card">
        <h2>
          <div className="book-return-title"><FaBook /> Return Book</div>
          <div className="book-return-close-btn"><Close/></div>
        </h2>

        {/* Search Inputs */}
        <div className="search-bar">
          <input
            type="text"
            placeholder="Enter Roll Number"
            name="rollNo"
            value={formData.rollNo}
            onChange={handleChange}
          />
          <input
            type="text"
            placeholder="Enter Book ID"
            name="bookId"
            value={formData.bookId}
            onChange={handleChange}
          />
          <button type="button" onClick={fetchIssueDetails}>
            <FaSearch />
          </button>
        </div>

        {/* Show details if found */}
        {returnData && (
          <div className="details-section">
            <h2>
              <FaUser /> Student & Book Details
            </h2>
            <p>
              <strong>Name:</strong> {returnData.StudentName}
            </p>
            <p>
              <strong>Semester:</strong> {returnData.Semester}
            </p>
            <p>
              <strong>Branch:</strong> {returnData.Branch}
            </p>
            <p>
              <strong>Book:</strong> {returnData.BookTitle} by{" "}
              {returnData.AuthorName}
            </p>
            <p>
              <strong>Issue Date:</strong>{" "}
              {new Date(returnData.IssueDate).toLocaleDateString()}
            </p>
            <p>
              <strong>Expected Return Date:</strong>{" "}
              {new Date(returnData.ReturnDate).toLocaleDateString()}
            </p>

            {/* Fine Section */}
            <div
              className="fine-section"
              style={{ color: fine > 0 ? "red" : "green" }}
            >
              {fine > 0 ? `Fine: ₹${fine}` : "No Fine"}
            </div>

            {/* Return Button */}
            <button className="submit-btn" onClick={handleReturn}>
              Return Book
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export default BookReturn;
