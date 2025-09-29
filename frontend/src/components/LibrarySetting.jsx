import React, { useState } from "react";
import "../Style/LibrarySetting.css";

function LibrarySetting({ onClose }) {
  const [maxBooks, setMaxBooks] = useState(6);
  const [fine, setFine] = useState("");
  const [oldPass, setOldPass] = useState("");
  const [newPass, setNewPass] = useState("");
  const [confirmPass, setConfirmPass] = useState("");
  const [reminder, setReminder] = useState(false);
  const [dailyEmail, setDailyEmail] = useState(false);
  const [logo, setLogo] = useState(null);
  const [language, setLanguage] = useState("English");

  const handleFileChange = (e) => {
    setLogo(e.target.files[0]);
  };

  const handleSave = () => {
    const settings = {
      maxBooks,
      fine,
      passwordChange: { oldPass, newPass, confirmPass },
      notifications: { reminder, dailyEmail },
      logo,
      language,
    };
    console.log("Settings Saved:", settings);
    alert("Settings Saved Successfully!");
    onClose();
  };

  return (
    <div className="modal-overlay">
      <div className="modal-container">
        <button className="close-btn" onClick={onClose}>×</button>
        <h2>Admin Settings</h2>

        {/* Max Books Issue */}
        <div className="setting-group">
          <label>Max Books Issue Per Student</label>
          <div className="slider-wrapper">
            <span>1</span>
            <input
              type="range"
              min="1"
              max="10"
              value={maxBooks}
              onChange={(e) => setMaxBooks(e.target.value)}
            />
            <span>10</span>
            <span className="value">{maxBooks}</span>
          </div>
        </div>

        {/* Fine Setting */}
        <div className="setting-group">
          <label>Per Day Fine Setting</label>
          <input
            type="number"
            placeholder="Fine per day in ₹"
            value={fine}
            onChange={(e) => setFine(e.target.value)}
          />
        </div>

        {/* Change Password */}
        <div className="setting-group">
          <label>Change Password</label>
          <input
            type="password"
            placeholder="Old Password"
            value={oldPass}
            onChange={(e) => setOldPass(e.target.value)}
          />
          <input
            type="password"
            placeholder="New Password"
            value={newPass}
            onChange={(e) => setNewPass(e.target.value)}
          />
          <input
            type="password"
            placeholder="Confirm Password"
            value={confirmPass}
            onChange={(e) => setConfirmPass(e.target.value)}
          />
        </div>

        {/* Notification Settings */}
        <div className="setting-group">
          <label>Notification Settings</label>
          <div>
            <input
              type="checkbox"
              checked={reminder}
              onChange={(e) => setReminder(e.target.checked)}
            />{" "}
            Send reminder 1 day before book return
          </div>
          <div>
            <input
              type="checkbox"
              checked={dailyEmail}
              onChange={(e) => setDailyEmail(e.target.checked)}
            />{" "}
            Send daily email until book is returned
          </div>
        </div>

        {/* Library Logo */}
        <div className="setting-group">
          <label>Library Logo</label>
          <input type="file" onChange={handleFileChange} />
        </div>

        {/* Language Selector */}
        <div className="setting-group">
          <label>Language Selector</label>
          <select
            value={language}
            onChange={(e) => setLanguage(e.target.value)}
          >
            <option>English</option>
            <option>Hindi</option>
            <option>Marathi</option>
            <option>Tamil</option>
          </select>
        </div>

        {/* Save Button */}
        <button className="save-btn" onClick={handleSave}>
          SAVE
        </button>
      </div>
    </div>
  );
}

export default LibrarySetting;