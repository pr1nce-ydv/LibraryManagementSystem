import axios from "axios";
import { useEffect, useState } from "react";
import { FaBook, FaEdit, FaTrash, FaSearch } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import "../Style/ViewBooks.css";
import Close from "../components/Close";

function ViewBooks() {
  const [books, setBooks] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    const fetchBooks = async () => {
      try {
        const response = await axios.get("http://localhost:3000/Books/viewbooks", {
          headers: { 
            Authorization: `Bearer ${localStorage.getItem('token')}`
          }
        });
        if (response.data) {
          setBooks(response.data);
        } else {
          console.log("No data found, please contact your administrator");
        }
      } catch (error) {
        console.error("Error fetching books:", error);
      }
    };
    fetchBooks();
  }, []);

  const filteredBooks = books.filter(
    (book) =>
      book.Title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      book.Author.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleDeleteBook = async (BookId) => {
    try {
      const response = await axios.delete(
        `http://localhost:3000/Books/Deletebook/${BookId}`,{
           headers: { 
          Authorization: `Bearer ${localStorage.getItem('token')}`
        } }
      );
      if (response.data) {
        setBooks((prevBooks) => prevBooks.filter((book) => book.BookId !== BookId));
      } else {
        console.log("No data found, please contact your administrator");
      }
    } catch (error) {
      console.error("Error deleting book:", error);
    }
  };

  return (
    <div className="ViewBook-container">
            <div className="ViewBook-close-btn"><Close /></div>
      <div className="ViewBook-header">
        <div className="ViewBook-icon">
          <h2><FaBook className="ViewBook-icon" />Library Books</h2>
        </div>
        <div className="ViewBook-header-actions">
          <div className="ViewBook-search">
            <input
              type="text"
              placeholder="Search books by title or author..."
              value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          <FaSearch className="ViewBook-search-icon" />
        </div>
        </div>
      </div>


      <div className="ViewBook-grid">
        {filteredBooks.map((book) => (
          <div key={book.BookId} className="ViewBook-card">
            <div className="ViewBook-content">
              {/* Left: Image */}
              <div className="ViewBook-image">
                <img src={book.Image} alt={book.Title} />
              </div>

              {/* Right: Details */}
              <div className="ViewBook-details">
                <h5 className="ViewBook-title">{book.Title}</h5>
                <span className="ViewBook-author"> Author :- {book.Author}</span>
                <span className="ViewBook-quantity">Quantity :- {book.Quantity}</span>
                <span className="ViewBook-id">Book ID :- {book.BookId}</span>
                <div className="ViewBook-description">
                  <label>Description</label>
                  <p>{book.Description}</p>
                </div>

              </div>
            </div>

            {/* Footer */}
            <div className="ViewBook-footer">
              <span className="ViewBook-genre">Genre: {book.Genre}</span>
              <div className="ViewBook-actions">
                <button
                  className="ViewBook-edit-btn"
                  onClick={() => navigate(`/Updatebooks/${book.BookId}`)}
                >
                  <FaEdit />
                </button>
                <button
                  className="ViewBook-delete-btn"
                  onClick={() => handleDeleteBook(book.BookId)}
                >
                  <FaTrash />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default ViewBooks;
