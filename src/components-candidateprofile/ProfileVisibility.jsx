import React from "react";
import "./ProfileVisibility.css";
import visibilityIcon from "../assets/ProfileVisibility-visibility.png";
import notifiedIcon from "../assets/ProfileVisibility-notified.png";
import viewsIcon from "../assets/ProfileVisibility-views.png";
import matchIcon from "../assets/ProfileVisibility-match.png";
import interviewIcon from "../assets/ProfileVisibility-interview.png";
import profileFrame from "../assets/ProfileVisibility-frame.png";
const ProfileVisibility = () => {
  return (
    <div className="profile-card">

      <h3 className="profile-title">Profile Visibility</h3>

      <p className="profile-subtitle">
        Your profile is <strong>70%</strong> visible to recruiters
      </p>

      <img
        src={profileFrame}
        alt="Profile Frame"
        className="profile-frame"
        />

      <div className="profile-stats">

        <div className="stat-box">
          <img
            src={visibilityIcon}
            alt="visibility"
            className="stat-icon"
          />
          <h4>70%</h4>
          <p>Visibility</p>
        </div>

        <div className="divider"></div>

        <div className="stat-box">
          <img
            src={notifiedIcon}
            alt="notified"
            className="stat-icon"
          />
          <h4>2.5X</h4>
          <p>Most likely to get noticed</p>
        </div>

        <div className="divider"></div>

        <div className="stat-box">
          <img
            src={viewsIcon}
            alt="views"
            className="stat-icon"
          />
          <h4>12</h4>
          <p>Profile Views in last 7 days</p>
        </div>

      </div>

      <h4 className="why-title">
        Why profile completion matters?
      </h4>

      <div className="benefit-item">

        <img
          src={matchIcon}
          alt="match"
          className="benefit-icon"
        />

        <div>
          <h5>Better job matches</h5>
          <p>Get matched with your ideal job.</p>
        </div>

      </div>

      <div className="benefit-item">

        <img
          src={interviewIcon}
          alt="interview"
          className="benefit-icon"
        />

        <div>
          <h5>More interview opportunities</h5>
          <p>Complete profile to get callbacks.</p>
        </div>

      </div>

    </div>
  );
};

export default ProfileVisibility;