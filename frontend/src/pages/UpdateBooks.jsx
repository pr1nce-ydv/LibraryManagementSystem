import { useState, useRef, useEffect } from "react";
import axios from "axios";
import { useNavigate, useParams } from "react-router-dom";
import { FaBook, FaCloudUploadAlt } from "react-icons/fa";
import "../Style/UpdateBook.css";
import Close from "../components/Close";
function UpdateBooks() {
  const navigate = useNavigate();
  const fileInputRef = useRef(null);

  //  get BookId from route: /Updatebooks/:BookId
  const { BookId } = useParams();

  const [selectedImage, setSelectedImage] = useState(null);
  const [formData, setFormData] = useState({
    bookId: "",
    image: "",
    title: "",
    author: "",
    genre: "",
    quantity: 1,
    description: "",
  });

  // controlled inputs
  const handleChange = (e) => {
    const { name, value } = e.target;
    // keep quantity as number
    setFormData((p) => ({
      ...p,
      [name]: name === "quantity" ? Number(value) : value,
    }));
  };

  // image to base64
  const handleImageChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onloadend = () => {
      setFormData((p) => ({ ...p, image: reader.result }));
      setSelectedImage(reader.result);
    };
    reader.readAsDataURL(file);
  };

  // 🔹 Prefill on mount when BookId present
  useEffect(() => {
    const fetchBook = async () => {
      try {
        const res = await axios.get(`http://localhost:3000/Books/${BookId}`, {
          headers: { Authorization: `Bearer ${localStorage.getItem("token")}` }
        });
        const data = res.data; // { BookId, Title, Author, Genre, Quantity, Description, Image }
        setFormData({
          bookId: data.BookId ?? "",
          image: data.Image ?? "",
          title: data.Title ?? "",
          author: data.Author ?? "",
          genre: data.Genre ?? "",
          quantity: data.Quantity ?? 1,
          description: data.Description ?? "",
        });
        setSelectedImage(data.Image ?? null);
      } catch (err) {
        if (err?.response?.status === 404) {
          alert("Book Not Found!");
        } else {
          alert("Error fetching book details");
        }
      }
    };
    if (BookId) fetchBook();
  }, [BookId]);

  // submit update
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.bookId) return alert("Invalid Book ID");
    if (!formData.image) return alert("Please choose an image");

    try {
      await axios.put(
        `http://localhost:3000/Books/updatebook/${formData.bookId}`,
        formData,
        { headers: { "Content-Type": "application/json",
          Authorization: `Bearer ${localStorage.getItem("token")}`
         } }
      );
      alert("Book Updated Successfully");
      navigate("/ViewBook");
    } catch (err) {
      console.error("Error updating book:", err);
      alert("Update Failed");
    }
  };

  return (
    <div className="ub-container">
      <div className="ub-card">
        <h2 className="ub-heading">
          <div className="ub-heading-title">
            <FaBook className="ub-heading-icon" /> Update Book</div>
          <div className="ub-heading-close-btn"><Close /></div>
        </h2>

        <form className="ub-form" onSubmit={handleSubmit}>
          {/* Top: Image + Fields grid */}
          <div className="ub-main">
            {/* Left: Image box */}
            <div className="ub-image-section">
              <div className="ub-image-preview">
                {selectedImage ? (
                  <img src={selectedImage} alt="Cover" />
                ) : (
                  <div className="ub-upload-placeholder">
                    <FaCloudUploadAlt className="ub-upload-icon" />
                    <span>Upload Cover</span>
                  </div>
                )}
              </div>

              <input
                type="file"
                ref={fileInputRef}
                onChange={handleImageChange}
                accept="image/*"
                className="ub-file-hidden"
              />
              <button
                type="button"
                className="ub-btn ub-btn-upload"
                onClick={() => fileInputRef.current?.click()}
              >
                <FaCloudUploadAlt />
                Choose Image
              </button>
            </div>

            {/* Right: Fields */}
            <div className="ub-fields">
              {/* Row 1: Title + Author */}
              <div className="ub-row">
                <div className="ub-field">
                  <label>Title</label>
                  <input
                    type="text"
                    name="title"
                    value={formData.title}
                    onChange={handleChange}
                    placeholder="Book title"
                    required
                  />
                </div>
                <div className="ub-field">
                  <label>Author</label>
                  <input
                    type="text"
                    name="author"
                    value={formData.author}
                    onChange={handleChange}
                    placeholder="Author name"
                    required
                  />
                </div>
              </div>

              {/* Row 2: Genre + Quantity */}
              <div className="ub-row">
                <div className="ub-field">
                  <label>Genre</label>
                  <input
                    type="text"
                    name="genre"
                    value={formData.genre}
                    onChange={handleChange}
                    placeholder="e.g. Programming"
                  />
                </div>
                <div className="ub-field">
                  <label>Quantity</label>
                  <input
                    type="number"
                    name="quantity"
                    value={formData.quantity}
                    onChange={handleChange}
                    min="1"
                  />
                </div>
              </div>

              {/* Row 3: Description full width */}
              <div className="ub-row ub-row-full">
                <div className="ub-field">
                  <label>Description</label>
                  <textarea
                    name="description"
                    rows="4"
                    value={formData.description}
                    onChange={handleChange}
                    placeholder="Short description…"
                    required
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Bottom: Buttons row */}
          <div className="ub-actions">
            <button
              type="button"
              className="ub-btn ub-btn-cancel"
              onClick={() => navigate("/ViewBook")}
            >
              Cancel
            </button>
            <button type="submit" className="ub-btn ub-btn-submit">
              Update Book
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default UpdateBooks;
