import { useState, useRef } from "react";
import axios from "axios";
import { FaBook, FaCloudUploadAlt } from "react-icons/fa";
import "../Style/AddBook.css";
import Close from "../components/Close";
function AddBook() {
  const fileInputRef = useRef(null);
  const [selectedImage, setSelectedImage] = useState(null);
  const [formData, setFormData] = useState({
    image: "",
    title: "",
    author: "",
    genre: "",
    quantity: "",
    bookId: "",
    description: ""
  });

  // input change handle
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  // reset file input
  const resetFileInput = () => {
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
      setSelectedImage(null);
    }
  };

  // image change handle
  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const base64String = reader.result;
        setFormData({
          ...formData,
          image: base64String
        });
        setSelectedImage(base64String);
      };
      reader.readAsDataURL(file);
    }
  };

  // form submit
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.image) {
      alert("Please select an image");
      return;
    }

    try {
      const response = await axios.post(
        "http://localhost:3000/Books/addbook",
        formData,
        {
          headers: {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${localStorage.getItem("token")}`
          }
        }
      );
      console.log(response.data);
      alert("Book Added Successfully");
      resetFileInput();
    } catch (error) {
      alert(error.response?.data?.message || "Error adding book");
    }

    setFormData({
      image: "",
      title: "",
      author: "",
      genre: "",
      quantity: "",
      bookId: "",
      description: ""
    });
  };

  return (
    <div className="Book-form-container">
      <div className="Book-form-card">
        <h2>
          <div className="Book-form-tital">
          <FaBook className="Book-icon" /> Add New Book
          <div className="Book-form-close-btn"><Close /></div>
          </div>
        </h2>
        <form onSubmit={handleSubmit}>
          <div className="Book-form-content">
            <div className="Book-section-line"></div>

            {/* Image Upload Section */}
            <div className="Book-image-upload-section">
              <div className="Book-image-preview">
                {selectedImage ? (
                  <img
                    src={selectedImage}
                    alt="Book Preview"
                    className="Book-preview-image"
                  />
                ) : (
                  <div className="Book-upload-placeholder">
                    <FaCloudUploadAlt className="Book-upload-icon" />
                    <span>Upload Book Cover</span>
                  </div>
                )}
              </div>

              <input
                type="file"
                ref={fileInputRef}
                onChange={handleImageChange}
                accept="image/*"
                style={{ display: "none" }}
              />

              <button
                type="button"
                onClick={() => fileInputRef.current.click()}
                className="Book-upload-btn"
              >
                <FaCloudUploadAlt /> Choose Image
              </button>
            </div>

            {/* Book Form Fields */}
            <div className="Book-form-grid">
              <div className="Book-form-grid-first">
                <div className="Book-form-group">
                  <input
                    type="text"
                    name="title"
                    value={formData.title}
                    onChange={handleChange}
                    required
                  />
                  <label>Title</label>
                </div>

                <div className="Book-form-group">
                  <input
                    type="text"
                    name="author"
                    value={formData.author}
                    onChange={handleChange}
                    required
                  />
                  <label>Author</label>
                </div>

                <div className="Book-form-group">
                  <input
                    type="text"
                    name="genre"
                    value={formData.genre}
                    onChange={handleChange}
                  />
                  <label>Genre</label>
                </div>
              </div>

              <div className="Book-form-grid-second">
                <div className="Book-form-group">
                  <input
                    type="number"
                    name="quantity"
                    value={formData.quantity}
                    onChange={handleChange}
                    min="1"
                    required
                  />
                  <label>Quantity</label>
                </div>

                <div className="Book-form-group">
                  <input
                    type="number"
                    name="bookId"
                    value={formData.bookId}
                    onChange={handleChange}
                    required
                  />
                  <label>Book ID</label>
                </div>

                <div className="Book-form-group">
                  <textarea
                    name="description"
                    value={formData.description}
                    onChange={handleChange}
                    required
                  ></textarea>
                  <label>Description</label>
                </div>
              </div>

              {/* MOTIVATION QUOTE */}
              <div className="Book-motivation-box">
                <p>
                  “A room without books is like a body without a soul.” <br />
                  <span> Insta id = pr1nce.ydv</span>
                </p>
              </div>
            </div>

            <button type="submit" className="Book-submitbtn">
              Add Book
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default AddBook;
