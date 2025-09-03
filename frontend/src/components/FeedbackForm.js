import React, { useState } from "react";
import axios from "axios";

export default function FeedbackForm({ onFeedbackSubmit }) {
  const [formData, setFormData] = useState({
    visit_frequency: "Regularly",
    food_quality: 0,
    service_quality: 0,
    overall_experience: 0,
    recommend: false,
    suggestions: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleStarClick = (field, value) => {
    setFormData({ ...formData, [field]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post("http://127.0.0.1:8000/api/feedback/", formData);
      alert("Feedback submitted successfully!");
      setFormData({
        visit_frequency: "Regularly",
        food_quality: 0,
        service_quality: 0,
        overall_experience: 0,
        recommend: false,
        suggestions: "",
      });
      onFeedbackSubmit();
    } catch (error) {
      console.error("Error submitting feedback:", error);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="feedback-form">
      <h2>Feedback Form</h2>

      <label>How often do you visit here?</label>
      <select
        name="visit_frequency"
        onChange={handleChange}
        value={formData.visit_frequency}
      >
        <option>Regularly</option>
        <option>Sometimes</option>
        <option>First time</option>
      </select>

      <label>Quality of the food</label>
      <div>
        {[1, 2, 3, 4, 5].map((star) => (
          <span key={star} onClick={() => handleStarClick("food_quality", star)}>
            {star <= formData.food_quality ? "⭐" : "☆"}
          </span>
        ))}
      </div>

      <label>Service Quality</label>
      <div>
        {[1, 2, 3, 4, 5].map((star) => (
          <span key={star} onClick={() => handleStarClick("service_quality", star)}>
            {star <= formData.service_quality ? "⭐" : "☆"}
          </span>
        ))}
      </div>

      <label>Overall Experience</label>
      <div>
        {[1, 2, 3, 4, 5].map((star) => (
          <span
            key={star}
            onClick={() => handleStarClick("overall_experience", star)}
          >
            {star <= formData.overall_experience ? "⭐" : "☆"}
          </span>
        ))}
      </div>

      <label>Would you recommend us?</label>
      <div>
        <input
          type="radio"
          name="recommend"
          checked={formData.recommend === true}
          onChange={() => setFormData({ ...formData, recommend: true })}
        />{" "}
        Yes
        <input
          type="radio"
          name="recommend"
          checked={formData.recommend === false}
          onChange={() => setFormData({ ...formData, recommend: false })}
        />{" "}
        No
      </div>

      <label>Your Suggestions</label>
      <textarea
        name="suggestions"
        value={formData.suggestions}
        onChange={handleChange}
      ></textarea>

      <button type="submit">Submit Feedback</button>
    </form>
  );
}
