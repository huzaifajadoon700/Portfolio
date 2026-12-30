import "./styles/Education.css";
import { education } from "../data/portfolio";

const Education = () => {
  return (
    <div className="education-section section-container" id="education">
      {education.map((item) => (
        <div className="education-item" key={item.label}>
          <h3>{item.label}</h3>
          <h4>{item.title}</h4>
          <p>
            {item.place}, {item.year}
          </p>
        </div>
      ))}
    </div>
  );
};

export default Education;
