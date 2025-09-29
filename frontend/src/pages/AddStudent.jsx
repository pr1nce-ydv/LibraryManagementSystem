import { useState, useRef } from 'react';
import { FaUserGraduate, FaCloudUploadAlt } from 'react-icons/fa';
import axios from 'axios';
import '../Style/AddStudent.css';
import Close from '../components/Close';
function AddStudent() {
  const fileInputRef = useRef(null);
  const [selectedImage, setSelectedImage] = useState(null);
  const [formData, setFormData] = useState({
    image: '',
    name: '',
    rollNo: '',
    semester: '',
    branch: '',
    contact: ''
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const resetFileInput = () => {
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
      setSelectedImage(null);
    }
  };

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

  const handleSubmit = async (e) => {
    e.preventDefault();
    // console.log(formData);
    resetFileInput();
    try {
      const response = await axios.post('http://localhost:3000/students/addstudent', formData,
        {
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${localStorage.getItem('token')}`
        }
      });
      console.log(response.data);
      alert("Student Added Successfully");
      
    } catch (error) {
      alert(error.response?.data?.message || "Error adding student");
    }
    setFormData({
      name: '',
      rollNo: '',
      semester: '',
      branch: '',
      contact: ''
    });
  };

  return (
    <div className="Student-container">
      <div className="Student-form-card">
        <h2>
          <div className="Student-form-card-title">
            <FaUserGraduate className="Student-icon" />
            Add New Student
          </div>
          <div className="Student-form-card-close-btn"><Close /></div>
        </h2>
        <form onSubmit={handleSubmit}>
          <div className="Student-form-content">
            <div className="Student-section-line"></div>
            <div className="Student-image-upload-section">
              <div className="Student-image-preview">
                {selectedImage ? (
                  <img
                    src={selectedImage}
                    alt="Student Preview"
                    className="Student-preview-image"
                  />
                ) : (
                  <div className="Student-upload-placeholder">
                    <FaCloudUploadAlt className="Student-upload-icon" />
                    <span>Upload Photo</span>
                  </div>
                )}
              </div>

              <input
                type="file"
                ref={fileInputRef}
                onChange={handleImageChange}
                accept="image/*"
                style={{ display: 'none' }}
              />

              <button
                type="button"
                onClick={() => fileInputRef.current.click()}
                className="Student-upload-btn"
              >
                <FaCloudUploadAlt /> Choose Photo
              </button>
            </div>
            <div className="Student-form-grid">
              <div className="Student-form-grid-first">
                <div className="Student-form-group">
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    placeholder=''
                  />
                  <label>Full Name</label>
                </div>

                <div className="Student-form-group">
                  <input
                    type="text"
                    name="rollNo"
                    value={formData.rollNo}
                    onChange={handleChange}
                    placeholder=''
                    required
                  />
                  <label>Roll Number</label>
                </div>
                <div className="Student-form-group">
                  <input
                    type="tel"
                    name="contact"
                    value={formData.contact}
                    onChange={handleChange}
                    placeholder=''
                    required
                    pattern="[0-9]{10}"
                  />
                  <label>Contact Number</label>
                </div>
              </div>
              <div className="Student-form-grid-second">
                <div className="Student-form-group">
                  <select
                    name="semester"
                    value={formData.semester}
                    onChange={handleChange}
                    required
                  >
                    <option value="">Select</option>
                    {[1, 2, 3, 4, 5, 6, 7, 8].map(sem => (

                      <option key={sem} value={sem}>Semester {sem}</option>
                    ))}
                  </select>
                  <label>Semester</label>
                </div>

                <div className="Student-form-group">
                  <select
                    name="branch"
                    value={formData.branch}
                    onChange={handleChange}
                    required
                  >
                    <option value="">Select</option>
                    <option value="CSE">Computer Science</option>
                    <option value="ECE">Electronics</option>
                    <option value="ME">Mechanical</option>
                    <option value="CE">Civil</option>
                  </select>
                  <label>Branch</label>
                </div>

              </div>
              {/* MOTIVATION QUOTE */}
              <div className="Student-motivation-box">
                <p>
                  “Education is the most powerful weapon which you can use to change the world.”
                  <br /> <span> Insta id = Pr1nce.ydv</span>
                </p>
              </div>
            </div>
            <button type="submit" className='Student-submitbtn'
             onClick={handleSubmit}>Add Student</button>
          </div>
        </form>
      </div>

    </div>
  );
}

export default AddStudent;