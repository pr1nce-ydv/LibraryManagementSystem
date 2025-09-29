import React from "react";
import "../Style/LibraryAbout.css";

const About = () => {
  return (
    <section className="about">
      <div className="about-container">
        <div className="about-content">
          <h1>About Our Project</h1>
          <p>
            <strong>Library Management System</strong> is a full-stack project
            designed to simplify and digitize library operations. It allows
            administrators to manage books, track students, and streamline issue
            & return processes with ease.
          </p>

          <p>
            Our goal is to replace the old manual system with a faster, more
            secure, and reliable digital platform. This project is built using
            modern web technologies to provide an interactive and user-friendly
            experience.
          </p>

          <ul className="about-features">
            <li>📚 Easy book management (add, update, delete)</li>
            <li>👨‍🎓 Student registration and tracking</li>
            <li>🕒 Issue & return system </li>
            <li>🔐 Secure admin authentication</li>
            <li>📊 Dashboard for real-time insights</li>
          </ul>

          <p>
            With this project, we aim to make library management smarter,
            efficient, and hassle-free for both admins and students.
          </p>
        </div>

        <div className="about-image">
          <img
            src="https://cdn-icons-png.flaticon.com/512/2232/2232688.png"
            alt="Library illustration"
          />
        </div>
      </div>
    </section>
  );
};

export default About;
