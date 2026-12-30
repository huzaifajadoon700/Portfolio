import "./styles/WhatIDo.css";
import { skills } from "../data/portfolio";

const WhatIDo = () => {
  return (
    <div className="whatIDO" id="skills">
      <div className="what-box">
        <h2 className="title">
          MY
          <div>
            <span className="do-h2">SKILLS</span>
          </div>
        </h2>
      </div>
      <div className="what-box">
        <div className="what-box-in">
          {skills.map((group) => (
            <div className="what-content" key={group.title}>
              <h3>{group.title}</h3>
              <div className="what-content-flex">
                {group.items.map((item) => (
                  <div className="what-tags" key={item}>
                    {item}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default WhatIDo;
