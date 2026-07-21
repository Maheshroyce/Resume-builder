import "./Education.css";
import ProfilePageEdit from "../assets/ProfilePage-edit.png";
import ProfilePageDelete from "../assets/ProfilePage-delete.png";
import ProfilePageTimeline from "../assets/ProfilePage-timeline.png";

const educationData = [
  {
    id: 1,
    degree: "Bachelor Of Engineering (CSE)",
    college: "Sethu Institute Of Technology",
    cgpa: "CGPA: 8.5/10",
    year: "2016-2020",
    score: "92%",
  },
  {
    id: 2,
    degree: "Higher Secondary (12th)",
    college: "Dav Matriculation School",
    year: "2015-2016",
    score: "90%",
  },
];

const Education = () => {
  return (
    <div className="edu-card">
      <h2 className="edu-title">Education</h2>

      <div className="edu-content">
        <div className="timeline-col">
          <img
            src={ProfilePageTimeline}
            alt="Timeline"
            className="timeline-png"
          />
        </div>

        <div className="edu-body">
          {educationData.map((item) => (
            <div className="edu-row" key={item.id}>
              <div className="edu-details">
                <h3>{item.degree}</h3>
                <p className="sub">{item.college}</p>

                {item.cgpa && (
                  <p className="cgpa">{item.cgpa}</p>
                )}
              </div>

              <div className="year-score">
                {item.year} | {item.score}
              </div>

              <div className="actions">
                <button className="btn">
                  <img src={ProfilePageEdit} alt="Edit" />
                </button>

                <button className="btn">
                  <img src={ProfilePageDelete} alt="Delete" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Education;