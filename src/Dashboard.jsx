import React from "react";
// import "./Dashboard.css";

import RecentActivity from "./components-candidateprofile/RecentActivity";
import UpcomingInterviews from "./components-candidateprofile/UpcomingInterviews";
import ProfileVisibility from "./components-candidateprofile/ProfileVisibility";

const Dashboard = () => {
  return (
    <div className="dashboard-page">
      <div className="dashboard-wrapper">
        <RecentActivity />
        <UpcomingInterviews />
        <ProfileVisibility />
      </div>
    </div>
  );
};

export default Dashboard;