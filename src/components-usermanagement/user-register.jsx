import React, { useState, useRef } from "react";
import "./user-register.css";
import registrationImg from "../assets/Candidate Registration.png";
import candidateIcon from "../assets/candidate-img.png";
import recruiterIcon from "../assets/recruiter-img.png";
import tickIcon from "../assets/tick-icon.png";
import uploadIcon from "../assets/upload-icon.png";

const UserRegister = () => {
  const [userType, setUserType] = useState("candidate");
  const fileInputRef = useRef(null);

  // Form State
  const [formData, setFormData] = useState({
    fullName: "",
    mobileNumber: "",
    email: "",
    degree: "",
    password: "",
    confirmPassword: "",
    termsAccepted: false,
  });
  const [file, setFile] = useState(null);
  const [errors, setErrors] = useState({});

  // Input Handler with strict typing rules
  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    let newValue = type === "checkbox" ? checked : value;

    // Strict constraints while typing
    if (name === "fullName") {
      newValue = newValue.replace(/[^a-zA-Z\s]/g, ""); // Allow only alphabets and spaces
    }
    if (name === "mobileNumber") {
      newValue = newValue.replace(/\D/g, "").slice(0, 10); // Allow only up to 10 digits
    }

    setFormData((prev) => ({
      ...prev,
      [name]: newValue,
    }));

    // Clear error dynamically when user corrects it
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  // Trigger File Dialog
  const handleUploadClick = () => {
    fileInputRef.current.click();
  };

  // Handle File Selection
  const handleFileChange = (e) => {
    const selectedFile = e.target.files[0];
    if (selectedFile) {
      const isAllowedType =
        selectedFile.type === "application/pdf" ||
        selectedFile.name.endsWith(".docx");
      const isAllowedSize = selectedFile.size <= 2 * 1024 * 1024; // 2MB

      if (!isAllowedType) {
        setErrors((prev) => ({ ...prev, resume: "Only PDF and DOCX are allowed" }));
        setFile(null);
        return;
      }
      if (!isAllowedSize) {
        setErrors((prev) => ({ ...prev, resume: "Maximum file size is 2MB" }));
        setFile(null);
        return;
      }

      setFile(selectedFile);
      setErrors((prev) => ({ ...prev, resume: "" }));
    }
  };

  // Form Validation
  const validateForm = () => {
    const newErrors = {};

    if (!formData.fullName.trim()) {
      newErrors.fullName = "Full name is required";
    }
    if (formData.mobileNumber.length !== 10) {
      newErrors.mobileNumber = "Enter a valid 10-digit mobile number";
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = "Enter a valid email address";
    }
    if (!formData.degree.trim()) {
      newErrors.degree = "Degree is required";
    }

    const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;
    if (!passwordRegex.test(formData.password)) {
      newErrors.password = "Min 8 chars, 1 uppercase, 1 lowercase, 1 number, 1 special char";
    }
    if (!formData.confirmPassword || formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = "Passwords do not match";
    }
    if (!file) {
      newErrors.resume = "Please upload your resume (PDF/DOCX, Max 2MB)";
    }
    if (!formData.termsAccepted) {
      newErrors.terms = "You must accept the terms and conditions";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // Handle Submission
  const handleSubmit = (e) => {
    e.preventDefault();
    if (validateForm()) {
      const submissionData = {
        ...formData,
        userType,
        resume: file.name,
      };
      console.log("Registration Successful:", submissionData);
      alert("Registration Successful! Check console for data.");
    }
  };

  return (
    <div className="register-page">
      <div className="register-container">
        {/* LEFT SIDE */}
        <div className="left-panel">
          <div className="left-inner">
            <div className="left-header">
              <h2>Create your account</h2>
              <p className="subtitle">
                Register and join our platform to connect,
                <br />
                collaborate and grow together.
              </p>
            </div>

            <div className="illustration">
              <img src={registrationImg} alt="Registration" />
            </div>

            <div className="left-content">
              <h1>
                Land your dream
                <br />
                career.
              </h1>
              <p className="description">
                Join the most active talent network and get discovered by
                top-tier employers globally.
              </p>
              <ul className="benefits">
                <li>
                    <img src={tickIcon} alt="Tick Icon" className="check-icon" />
                    Find your dream job
                </li>
                <li>
                    <img src={tickIcon} alt="Tick Icon" className="check-icon" />
                    Get noticed by top employers
                </li>
                <li>
                    <img src={tickIcon} alt="Tick Icon" className="check-icon" />       
                    personalized job alerts
                </li>               
                <li>
                    <img src={tickIcon} alt="Tick Icon" className="check-icon" />
                    Track your applications
                </li>
                
              </ul>
            </div>
          </div>
        </div>

        {/* RIGHT SIDE */}
        <div className="right-panel">
          <div className="right-inner">
            <h2 className="form-title">User Registration</h2>

            <label className="label">I am Registering as</label>
            <div className="user-type">
              {/* Candidate */}
              <div
                className={`type-card ${userType === "candidate" ? "active" : ""}`}
                onClick={() => setUserType("candidate")}
              >
                <div className="card-header">
                  <img src={candidateIcon} alt="Candidate" />
                  <div className={`radio ${userType === "candidate" ? "selected" : ""}`}></div>
                </div>
                <h4>Candidate</h4>
                <p>Explore jobs take next step</p>
              </div>

              {/* Recruiter */}
              <div
                className={`type-card ${userType === "recruiter" ? "active" : ""}`}
                onClick={() => setUserType("recruiter")}
              >
                <div className="card-header">
                  <img src={recruiterIcon} alt="Recruiter" />
                  <div className={`radio ${userType === "recruiter" ? "selected" : ""}`}></div>
                </div>
                <h4>Recruiter</h4>
                <p>Post jobs find talent and hire</p>
              </div>
            </div>

            <form className="register-form" onSubmit={handleSubmit} noValidate>
              <div className="form-grid">
                <div className="input-group">
                  <label>Full Name</label>
                  <input
                    type="text"
                    name="fullName"
                    placeholder="Thilak"
                    value={formData.fullName}
                    onChange={handleInputChange}
                    className={errors.fullName ? "error-border" : ""}
                  />
                  {errors.fullName && <span className="error-text">{errors.fullName}</span>}
                </div>

                <div className="input-group">
                  <label>Mobile Number</label>
                  <input
                    type="text"
                    name="mobileNumber"
                    placeholder="1234567890"
                    value={formData.mobileNumber}
                    onChange={handleInputChange}
                    className={errors.mobileNumber ? "error-border" : ""}
                  />
                  {errors.mobileNumber && <span className="error-text">{errors.mobileNumber}</span>}
                </div>

                <div className="input-group">
                  <label>Enter Your Email Address</label>
                  <input
                    type="email"
                    name="email"
                    placeholder="Thilak1@gmail.com"
                    value={formData.email}
                    onChange={handleInputChange}
                    className={errors.email ? "error-border" : ""}
                  />
                  {errors.email && <span className="error-text">{errors.email}</span>}
                </div>

                <div className="input-group">
                  <label>Degree</label>
                  <input
                    type="text"
                    name="degree"
                    placeholder="B.E Civil Engineer"
                    value={formData.degree}
                    onChange={handleInputChange}
                    className={errors.degree ? "error-border" : ""}
                  />
                  {errors.degree && <span className="error-text">{errors.degree}</span>}
                </div>

                <div className="input-group">
                  <label>Password</label>
                  <input
                    type="password"
                    name="password"
                    placeholder="**********"
                    value={formData.password}
                    onChange={handleInputChange}
                    className={errors.password ? "error-border" : ""}
                  />
                  {errors.password && <span className="error-text">{errors.password}</span>}
                </div>

                <div className="input-group">
                  <label>Confirm password</label>
                  <input
                    type="password"
                    name="confirmPassword"
                    placeholder="**********"
                    value={formData.confirmPassword}
                    onChange={handleInputChange}
                    className={errors.confirmPassword ? "error-border" : ""}
                  />
                  {errors.confirmPassword && <span className="error-text">{errors.confirmPassword}</span>}
                </div>
              </div>

              {/* Upload */}
              <div className="upload-section">
                <label>Upload Resume *</label>
                <input
                  type="file"
                  accept=".pdf, .docx"
                  ref={fileInputRef}
                  style={{ display: "none" }}
                  onChange={handleFileChange}
                />
                <div
                  className={`upload-box ${errors.resume ? "error-border" : ""}`}
                  onClick={handleUploadClick}
                >
                  {/* Replaced the emoji with your custom Figma icon here */}
                  <img src={uploadIcon} alt="Upload" className="upload-icon" />
                  <span>{file ? file.name : "Click to upload (PDF, DOCX up to 2MB)"}</span>
                </div>
                {errors.resume && <span className="error-text">{errors.resume}</span>}
              </div>

              {/* Terms */}
              <div className="terms">
                <input
                  type="checkbox"
                  name="termsAccepted"
                  checked={formData.termsAccepted}
                  onChange={handleInputChange}
                />
                <span>
                  I agree to the <a href="/">Terms of Service</a> and <a href="/">Privacy Policy</a> regarding my administrative access.
                </span>
              </div>
              {errors.terms && <span className="error-text block-error">{errors.terms}</span>}

              <button type="submit" className="register-btn">
                Complete Registration
              </button>

              <p className="signin">
                Already have an admin account? <a href="/">Sign In here</a>
              </p>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UserRegister;