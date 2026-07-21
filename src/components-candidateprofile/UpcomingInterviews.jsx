import React from "react";
import "./UpcomingInterviews.css";
import calendarIcon from "../assets/RecentActivity-calender.png";

const interviews = [
  {
    id: 1,
    month: "May",
    day: "17",
    title: "GD Round",
    company: "Microsoft",
    time: "11:00",
  },
  {
    id: 2,
    month: "May",
    day: "20",
    title: "HR Round",
    company: "Paypal",
    time: "14:00",
  },
  {
    id: 3,
    month: "May",
    day: "11",
    title: "Aptitude Test",
    company: "Flipkart",
    time: "10:00",
  },
  {
    id: 4,
    month: "May",
    day: "13",
    title: "HR Round",
    company: "Zoho",
    time: "15:00",
  },
];

const UpcomingInterviews = () => {
  return (
    <div className="upcoming-card">
      <h3 className="upcoming-title">
        Upcoming Interviews
      </h3>

      <div className="upcoming-list">
        {interviews.map((item) => (
          <div className="interview-item" key={item.id}>

            <div className="date-box">
              <span className="month">
                {item.month}
              </span>

              <span className="day">
                {item.day}
              </span>
            </div>

            <div className="interview-details">
              <h4>{item.title}</h4>
              <p>{item.company}</p>
            </div>

            <div className="interview-time">

              <span>{item.time}</span>

              <img
                src={calendarIcon}
                alt="Calendar"
                className="calendar-icon"
              />

            </div>

          </div>
        ))}
      </div>
    </div>
  );
};

export default UpcomingInterviews;