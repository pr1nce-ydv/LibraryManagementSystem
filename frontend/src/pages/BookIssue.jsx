import { useState, useEffect } from 'react';
import { FaBook, FaUser, FaCalendar, FaSearch } from 'react-icons/fa';
import axios from 'axios';
import '../Style/BookIssue.css'; 
import Close from '../components/Close';

function BookIssue() {
  const [studentData, setStudentData] = useState(null);
  const [bookData, setBookData] = useState(null);
  const [formData, setFormData] = useState({
    rollNo: '',
    studentName: '',
    semester: '',
    branch: '',
    bookId: '',
    bookTitle: '',
    author: '',
    issueDate: '',
    returnDate: ''
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const searchStudent = async (rollNo) => {
    try {
      const response = await axios.get(`http://localhost:3000/students/studentdetails/${rollNo}`, {
        headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
      });
      setStudentData(response.data);
    } catch (error) {
      console.error('Error fetching student:', error);
    }
  };

  useEffect(() => {
    if (studentData) {
      setFormData((prev) => ({
        ...prev,
        studentName: studentData.Name || "",
        semester: studentData.Semester || "",
        branch: studentData.Branch || "",
      }));
    }
  }, [studentData]);

  const searchBook = async (bookId) => {
    try {
      const response = await axios.get(`http://localhost:3000/books/${bookId}`, {
        headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
      });
      setBookData(response.data);
    } catch (error) {
      console.error("Error fetching book:", error);
      setBookData(null);
      alert("BOOK NOT FOUND");
    }
  };

  useEffect(() => {
    if (bookData) {
      setFormData((prev) => ({
        ...prev,
        bookTitle: bookData.Title || "",
        author: bookData.Author || "",
      }));
    } else {
      setFormData((prev) => ({
        ...prev,
        bookTitle: "",
        author: "",
      }));
    }
  }, [bookData]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!bookData) {
      alert("You cannot issue this book. Book not found!");
      return;
    }

    try {
      await axios.post("http://localhost:3000/Operations/BookIssue", formData, {
        headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
      });
      alert("Book issued successfully!");
      setFormData({
        rollNo: "",
        studentName: "",
        semester: "",
        branch: "",
        bookId: "",
        bookTitle: "",
        author: "",
        issueDate: "",
        returnDate: "",
      });
      setStudentData(null);
      setBookData(null);
    } catch (error) {
      console.error("Error issuing book:", error);
    }
  };

  return (
    <div className="book-issue-container">
      <div className="book-issue-card">
        <h1>
          <div className="book-issue-card-title"><FaBook className="icon" /> Issue Book</div>
          <div className="book-issue-card-close-btn"><Close/></div>
        </h1>

        <form onSubmit={handleSubmit}>
          {/* Student Details */}
          <div className="form-section">
            <h2><FaUser /> Student Details</h2>
            <div className="search-bar">
              <input
                type="text"
                placeholder="Enter Roll Number"
                value={formData.rollNo || ""}
                onChange={handleChange}
                name="rollNo"
              />
              <button type="button" onClick={() => searchStudent(formData.rollNo)}>
                <FaSearch />
              </button>
            </div>

            <div className="forms-grid">
              <div className="input-group">
                <input
                  type="text"
                  name="studentName"
                  placeholder=" "
                  value={formData.studentName || ""}
                  onChange={handleChange}
                  required
                />
                <label>Student Name</label>
              </div>
              <div className="input-group">
                <input
                  type="text"
                  name="semester"
                  placeholder=" "
                  value={formData.semester || ""}
                  onChange={handleChange}
                  required
                />
                <label>Semester</label>
              </div>
              <div className="input-group">
                <input
                  type="text"
                  name="branch"
                  placeholder=" "
                  value={formData.branch || ""}
                  onChange={handleChange}
                  required
                />
                <label>Branch</label>
              </div>
            </div>
          </div>

          {/* Book Details */}
          <div className="form-section">
            <h2><FaBook /> Book Details</h2>
            <div className="search-bar">
              <input
                type="text"
                placeholder="Enter Book ID"
                value={formData.bookId || ""}
                onChange={handleChange}
                name="bookId"
              />
              <button type="button" onClick={() => searchBook(formData.bookId)}>
                <FaSearch />
              </button>
            </div>

            <div className="form-grid">
              <div className="input-group">
                <input
                  type="text"
                  name="bookTitle"
                  placeholder=" "
                  value={formData.bookTitle || ""}
                  onChange={handleChange}
                  required
                />
                <label>Book Title</label>
              </div>
              <div className="input-group">
                <input
                  type="text"
                  name="author"
                  placeholder=" "
                  value={formData.author || ""}
                  onChange={handleChange}
                  required
                />
                <label>Author</label>
              </div>
            </div>
          </div>

          {/* Issue Details */}
          <div className="form-section">
            <h2><FaCalendar /> Issue Details</h2>
            <div className="form-grid">
              <div className="input-group">
                <input
                  type="date"
                  name="returnDate"
                  placeholder=" "
                  value={formData.returnDate || ""}
                  onChange={handleChange}
                  required
                />
                <label>Return Date</label>
              </div>
            </div>
          </div>

          <button type="submit" className="submit-btn">Issue Book</button>
        </form>
      </div>
    </div>
  );
}

export default BookIssue;
