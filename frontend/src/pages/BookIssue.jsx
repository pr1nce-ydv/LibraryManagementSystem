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
      console.log(response.data.data," student data from backend in BookIssue.jsx");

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
      console.log(studentData.Name,);
    }
  }, [studentData]);

const searchBook = async (bookId) => {
  try {
    const response = await axios.get(`http://localhost:3000/books/${bookId}`, {
      headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
    });
    setBookData(response.data); // agar book mil gayi to set kar denge
  } catch (error) {
    console.error("Error fetching book:", error);
    setBookData(null); // agar book nahi mili to null kar do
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
    // agar book not found to fields empty kar do
    setFormData((prev) => ({
      ...prev,
      bookTitle: "",
      author: "",
    }));
  }
}, [bookData]);
const handleSubmit = async (e) => {
  e.preventDefault();

  // Agar bookData null hai to stop karo
  if (!bookData) {
    alert("You cannot issue this book. Book not found!");
    return;
  }

  try {
    await axios.post("http://localhost:3000/Operations/BookIssue", formData, {
      headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
    })  ;
    alert("Book issued successfully!");

    // Reset form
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
          {/* Student Details Section */}
          <div className="form-section">
            <h2><FaUser /> Student Details</h2>
            <div className="search-bar">
              <input
                type="text"
                placeholder="Enter Roll Number"
                value={formData.rollNo || ""}
                onChange={(e) => handleChange(e)}
                name="rollNo"
              />
              <button type="button" onClick={() => searchStudent(formData.rollNo)}>
                <FaSearch />
              </button>
            </div>

            <div className="forms-grid">
              <div className="input-group">
                <label>Student Name</label>
                <input
                  type="text"
                  name="studentName"
                  value={formData.studentName || ""}
                  onChange={handleChange}
                  required

                />
              </div>
              <div className="input-group">
                <label>Semester</label>
                <input
                  type="text"
                  name="semester"
                  value={formData.semester || ""}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="input-group">
                <label>Branch</label>
                <input
                  type="text"
                  name="branch"
                  value={formData.branch || ""}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>
          </div>

          {/* Book Details Section */}
          <div className="form-section">
            <h2><FaBook /> Book Details</h2>
            <div className="search-bar">
              <input
                type="text"
                placeholder="Enter Book ID"
                value={formData.bookId || ""}
                onChange={(e) => handleChange(e)}
                name="bookId"
              />
              <button type="button" onClick={() => searchBook(formData.bookId)}>
                <FaSearch />
              </button>
            </div>

            <div className="form-grid">
              <div className="input-group">
                <label>Book Title</label>
                <input
                  type="text"
                  name="bookTitle"
                  value={formData.bookTitle || ""}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="input-group">
                <label>Author</label>
                <input
                  type="text"
                  name="author"
                  value={formData.author || ""}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>
          </div>

          {/* Issue Details Section */}
          <div className="form-section">
            <h2><FaCalendar /> Issue Details</h2>
            <div className="form-grid">
              <div className="input-group">
                <label>Return Date</label>
                <input
                  type="date"
                  name="returnDate"
                  value={formData.returnDate || ""}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>
          </div>

          <button type="submit" className="submit-btn">
            Issue Book
          </button>
        </form>
      </div>
    </div>
  );
}

export default BookIssue;