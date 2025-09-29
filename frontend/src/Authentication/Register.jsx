import React, { useState } from "react";
import axios from "axios";
import "../Style/AdminRegister.css";

const AdminRegister = () => {
  const [formData, setFormData] = useState({
    username: "",
    email: "",
    password: "",
    confirmPassword: ""
  });

  const [message, setMessage] = useState("");
  const [isSuccess, setIsSuccess] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setMessage(""); // clear message on typing
  };

  const showMessage = (msg, success) => {
    setMessage(msg);
    setIsSuccess(success);
    setTimeout(() => setMessage(""), 3000); // auto-hide message
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (formData.password !== formData.confirmPassword) {
      showMessage("Passwords do not match!", false);
      return;
    }

    setIsSubmitting(true);

    axios
      .post("http://localhost:3000/authentication/register", {
        username: formData.username,
        email: formData.email,
        password: formData.password
      })
      .then((res) => {
        showMessage(res.data.message || "Admin registered successfully!", true);
        setFormData({ username: "", email: "", password: "", confirmPassword: "" }); // reset form
      })
      .catch((err) => {
        showMessage(err.response?.data?.message || "Registration failed!", false);
      })
      .finally(() => setIsSubmitting(false));
  };

  return (
    <div className="register-container">
      <h2>Admin Register</h2>
      <form onSubmit={handleSubmit} className="register-form">

        {/** Floating Input Fields **/}
        {["username", "email", "password", "confirmPassword"].map((field, idx) => (
          <div className="input-group" key={idx}>
            <input
              type={field.includes("password") ? "password" : field === "email" ? "email" : "text"}
              name={field}
              value={formData[field]}
              onChange={handleChange}
              required
            />
            <label className={formData[field] ? "filled" : ""}>
              {field === "confirmPassword" ? "Confirm Password" : field.charAt(0).toUpperCase() + field.slice(1)}
            </label>
          </div>
        ))}

        <button type="submit" disabled={isSubmitting}>
          {isSubmitting ? "Registering..." : "Register"}
        </button>
      </form>

      {message && (
        <p className={`register-message ${isSuccess ? "success" : "error"}`}>
          {message}
        </p>
      )}
      <p className="password-note">💡 Remember your password!</p>
    </div>
  );
};

export default AdminRegister;
