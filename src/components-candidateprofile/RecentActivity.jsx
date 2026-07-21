import React from "react";
import "./RecentActivity.css";
import resumeIcon from "../assets/RecentActivity-resume.png";
import applyIcon from "../assets/RecentActivity-apply.png";
import eyeIcon from "../assets/RecentActivity-eye.png";
import jobMatchIcon from "../assets/RecentActivity-jobmatch.png";
import skillIcon from "../assets/RecentActivity-skill.png";

const activities = [
  {
    id: 1,
    icon: resumeIcon,
    title: "Resume Optimized",
    subtitle: "AI optimization completed",
    time: "10:45 AM",
  },
  {
    id: 2,
    icon: applyIcon,
    title: "Applied for Product Manager",
    subtitle: "Google India",
    time: "10:00 AM",
  },
  {
    id: 3,
    icon: eyeIcon,
    title: "Profile Viewed",
    subtitle: "By Amazon Recruiter",
    time: "14:30 PM",
  },
  {
    id: 4,
    icon: jobMatchIcon,
    title: "New Job Match Found",
    subtitle: "3 new jobs match your profile",
    time: "Yesterday",
  },
  {
    id: 5,
    icon: skillIcon,
    title: "Skill Assessment Completed",
    subtitle: "Data Analysis - Advanced",
    time: "July 10",
  },
];

const RecentActivity = () => {
  return (
    <div className="recent-activity-card">
      <h3 className="recent-activity-title">Recent Activity</h3>

      <div className="recent-activity-list">
        {activities.map((activity) => (
          <div className="recent-activity-item" key={activity.id}>
            <div className="recent-activity-left">
              <div className="recent-activity-icon">
                <img src={activity.icon} alt={activity.title} />
              </div>

              <div className="recent-activity-content">
                <h4>{activity.title}</h4>
                <p>{activity.subtitle}</p>
              </div>
            </div>

            <span className="recent-activity-time">
              {activity.time}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default RecentActivity;