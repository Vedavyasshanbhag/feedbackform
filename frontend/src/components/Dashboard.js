import React, { useEffect, useState } from "react";
import axios from "axios";

export default function Dashboard() {
  const [feedbacks, setFeedbacks] = useState([]);

  const fetchData = async () => {
    try {
      const res = await axios.get("http://127.0.0.1:8000/api/feedback/");
      setFeedbacks(res.data);
    } catch (error) {
      console.error("Error fetching feedback:", error);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  return (
    <div className="dashboard">
      <h2>Feedback Dashboard</h2>
      <table>
        <thead>
          <tr>
            <th>Visit</th>
            <th>Food</th>
            <th>Service</th>
            <th>Experience</th>
            <th>Recommend</th>
            <th>Suggestions</th>
          </tr>
        </thead>
        <tbody>
          {feedbacks.map((fb) => (
            <tr key={fb.id}>
              <td>{fb.visit_frequency}</td>
              <td>{fb.food_quality}</td>
              <td>{fb.service_quality}</td>
              <td>{fb.overall_experience}</td>
              <td>{fb.recommend ? "Yes" : "No"}</td>
              <td>{fb.suggestions}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
