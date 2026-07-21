import "./Experience.css";
import ProfilePageEdit from "../assets/ProfilePage-edit.png";
import ProfilePageDelete from "../assets/ProfilePage-delete.png";
import ProfilePageTimeline from "../assets/ProfilePage-timeline.png";

const experienceData = [
  { id: 1, role: "Full Stack Developer", company: "Sutherland Global Services", duration: "June 2025 - Present.", location: "Chennai, India" },
  { id: 2, role: "Front End Developer Intern", company: "TechNova Solutions", duration: "February 2025 - June 2025.", location: "Chennai, India" },
];

const Experience = () => {
  return (
    <div className="card-container">
      <h2 className="card-title">Experience</h2>
      <div className="card-content">
        {/* Timeline is moved OUTSIDE the map to be one continuous line */}
        <div className="timeline-col">
          <img src={ProfilePageTimeline} alt="Timeline" className="timeline-png" />
        </div>
        <div className="card-body">
          {experienceData.map((item) => (
            <div className="row" key={item.id}>
              <div className="details">
                <h3>{item.role}</h3>
                <p className="sub">{item.company}</p>
                <p className="sub">{item.duration}</p>
              </div>
              <div className="location">{item.location}</div>
              <div className="actions">
                <button className="btn"><img src={ProfilePageEdit} alt="Edit" /></button>
                <button className="btn"><img src={ProfilePageDelete} alt="Delete" /></button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
export default Experience;