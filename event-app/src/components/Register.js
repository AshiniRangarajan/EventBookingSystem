import React, { useState } from "react";
import axios from "axios";

const Register = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [mobile, setMobile] = useState("");
  const [password, setPassword] = useState("");
  const [rePassword, setRePassword] = useState("");
  const [role, setRole] = useState("user");
  const [error, setError] = useState("");
  const [successMessage, setSuccessMessage] = useState("");

  const validateForm = () => {
    // Name: only alphabets and spaces
    const nameRegex = /^[A-Za-z\s]+$/;
    if (!nameRegex.test(name)) {
      return "Name must contain only alphabets.";
    }

    // Email: must end with @gmail.com and no numbers-only before @
    const emailRegex = /^[a-zA-Z0-9._%+-]+@gmail\.com$/;
    const beforeAt = email.split("@")[0];
    if (!emailRegex.test(email) || /^\d+$/.test(beforeAt)) {
      return "Email must be a valid Gmail address and not be numbers only.";
    }

    // Mobile: exactly 10 digits
    const mobileRegex = /^[0-9]{10}$/;
    if (!mobileRegex.test(mobile)) {
      return "Mobile number must be exactly 10 digits.";
    }

    // Passwords match
    if (password !== rePassword) {
      return "Passwords do not match.";
    }

    return ""; // No errors
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const validationError = validateForm();
    if (validationError) {
      setError(validationError);
      setSuccessMessage("");
      return;
    }

    try {
      const response = await axios.post("http://localhost:5000/api/auth/register", {
        name,
        email,
        mobile,
        password,
        rePassword,
        role,
      });

      setSuccessMessage(response.data.message);
      setError("");
    } catch (err) {
      setError(err.response?.data?.message || "Error registering user.");
      setSuccessMessage("");
    }
  };

  return (
    <div className="register-container">
      <div className="register-box">
        <h2>Join Us Today!</h2>
        <p className="quote">"Every journey begins with a single step. Welcome aboard!"</p>

        {error && <p className="error-message">{error}</p>}
        {successMessage && <p className="success-message">{successMessage}</p>}

        <form onSubmit={handleSubmit}>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Name"
            required
          />
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Email (example@gmail.com)"
            required
          />
          <input
            type="text"
            value={mobile}
            onChange={(e) => setMobile(e.target.value)}
            placeholder="Mobile (10 digits)"
            required
          />
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Password"
            required
          />
          <input
            type="password"
            value={rePassword}
            onChange={(e) => setRePassword(e.target.value)}
            placeholder="Confirm Password"
            required
          />
          <button type="submit">Register</button>
        </form>

        <p className="quote">"Your future self will thank you for taking this step today!"</p>
      </div>
    </div>
  );
};

export default Register;
