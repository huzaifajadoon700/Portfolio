import "./styles/Career.css";
import { experience } from "../data/portfolio";

const Career = () => {
  return (
    <div className="career-section section-container" id="experience">
      <div className="career-container">
        <h2 className="section-heading">Experience</h2>
        <div className="career-info">
          <div className="career-timeline">
            <div className="career-dot"></div>
          </div>
          {experience.map((job) => (
            <div className="career-info-box" key={job.role}>
              <div className="career-info-in">
                <h4>{job.role}</h4>
                <span className="career-period">{job.period}</span>
              </div>
              {job.company && <h5>{job.company}</h5>}
              {job.description && <p>{job.description}</p>}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Career;
