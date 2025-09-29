import { useState, useRef, useEffect } from 'react';
import { FaUserEdit, FaCloudUploadAlt } from 'react-icons/fa';
import axios from 'axios';
import Close from '../components/Close';
import { useParams, useNavigate } from 'react-router-dom';
import '../Style/AddStudent.css';
function UpdateStudent() {
  const fileInputRef = useRef(null);
  const { rollNo } = useParams(); // route se rollNo lena
  const navigate = useNavigate();

  const [selectedImage, setSelectedImage] = useState(null);
  const [formData, setFormData] = useState({
    image: '',
    name: '',
    rollNo: '',
    semester: '',
    branch: '',
    contact: ''
  });

  //  Form ke input ke liye change handler
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  //  Image input ko reset karna
  // const resetFileInput = () => {
  //   if (fileInputRef.current) {
  //     fileInputRef.current.value = '';
  //     setSelectedImage(null);
  //   }
  // };

  //  Image ko base64 me convert karna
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

  //  Student ka purana data fetch karna
  useEffect(() => {
    const fetchStudentData = async () => {
      try {
        if (!rollNo) return;
        const response = await axios.get(`http://localhost:3000/students/studentdetails/${rollNo}`, {
          headers: {
            Authorization: `Bearer ${localStorage.getItem('token')}`
          }
        });
        const data = response.data;

        setFormData({
          image: data.Image || '',
          name: data.Name || '',
          rollNo: data.RollNo || '',
          semester: data.Semester || '',
          branch: data.Branch || '',
          contact: data.Contact || '',
        });
        setSelectedImage(data.Image || null); // Preview ke liye
      } catch (error) {
        console.error("Error fetching student data:", error);
        alert("Failed to load student data");
      }
    };
    fetchStudentData();
  }, [rollNo]);

  // 🔹 Update submit handler
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.rollNo) {
      alert("Roll Number is required to update student");
      return;
    }

    try {
      const response = await axios.put(
        `http://localhost:3000/students/updatestudent/${formData.rollNo}`,
        formData,
        { headers: { 'Content-Type': 'application/json',
          Authorization: `Bearer ${localStorage.getItem("token")}`
         } }
      );

      console.log(response.data);
      alert("Student Updated Successfully");
      navigate(-1); // back to previous page
    } catch (error) {
      console.error("Error updating student:", error);
      alert(" Failed to update student");
    }
  };

  return (
    <div className="Student-container">
      <div className="Student-form-card">
        <h2>
          <div className="Student-form-card-title">
            <FaUserEdit className="Student-icon" /> Update Student
          </div>
          <div className="Student-form-card-close-btn"><Close /></div>
        </h2>

        <form>
          <div className="Student-form-content">
            <div className="Student-section-line"></div>

            {/* 🔹 Image Upload Section */}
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

            {/* 🔹 Form Fields */}
            <div className="Student-form-grid">
              <div className="Student-form-grid-first">
                <div className="Student-form-group">
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                  />
                  <label>Full Name</label>
                </div>

                <div className="Student-form-group">
                  <input
                    type="text"
                    name="rollNo"
                    value={formData.rollNo}
                    onChange={handleChange}
                    required
                    readOnly // Roll No ko edit mat karna
                  />
                  <label>Roll Number</label>
                </div>

                <div className="Student-form-group">
                  <input
                    type="tel"
                    name="contact"
                    value={formData.contact}
                    onChange={handleChange}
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

              {/* Motivation Box */}
              <div className="Student-motivation-box">
                <p>
                  “Change is the end result of all true learning.”
                  <br /> <span>Insta id = Pr1nce.ydv</span>
                </p>
              </div>
            </div>

              </div>
            {/* 🔹 Submit Button */}
            <div className="student-cancel-update-btn">
            <button type='button' className='Student-cancel' 
            onClick={() => navigate(-1)}  >Cancel</button>
            <button onClick={handleSubmit}  className='Student-submitbtn'
                 >Update Student</button>
            </div>
        </form>
      </div>
    </div>
  );
}

export default UpdateStudent;
