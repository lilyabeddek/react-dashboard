import React from "react";
import "./Dashboard.css";

const Dashboard = ({ completedCount = 0 }) => {
  const handleSync = () => {
    console.log("Synced!");
  };

  return (
    <>
      <h1>Task Board Dashboard</h1>
      <div className="card">
        <p>
          ✅ Tasks completed: <strong>{completedCount}</strong>
        </p>
        <button onClick={handleSync}>🔄 Sync Mobile Data</button>
      </div>
    </>
  );
};

export default Dashboard;
