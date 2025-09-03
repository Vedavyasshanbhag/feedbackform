import React, { useState } from "react";
import Dashboard from "./components/Dashboard";
import FeedbackForm from "./components/FeedbackForm";
import "./App.css";

function App() {
  const [refresh, setRefresh] = useState(false);

  const refreshDashboard = () => {
    setRefresh(!refresh);
  };

  return (
    <div className="app-container">
      <h1>Uniwell Feedback</h1>
      <FeedbackForm onFeedbackSubmit={refreshDashboard} />
      <Dashboard key={refresh} />
    </div>
  );
}

export default App;
