import { PropsWithChildren } from "react";
import "./styles/Landing.css";
import { links, profile } from "../data/portfolio";

const Landing = ({ children }: PropsWithChildren) => {
  return (
    <>
      <div className="landing-section" id="landingDiv">
        <div className="landing-container">
          <div className="landing-intro">
            <h2>Hello! I'm</h2>
            <h1>
              {profile.firstName}
              <br />
              <span>{profile.lastName}</span>
            </h1>
          </div>
          <div className="landing-info">
            <h3>Full Stack</h3>
            <h2>Developer</h2>
            <p>{profile.tagline}</p>
            <div className="landing-actions">
              <a
                href="#work"
                data-href="#work"
                className="landing-btn landing-btn-primary"
                data-cursor="disable"
              >
                View projects
              </a>
              <a
                href={`mailto:${links.email}`}
                className="landing-btn"
                data-cursor="disable"
              >
                Email me
              </a>
            </div>
          </div>
        </div>
        {children}
      </div>
    </>
  );
};

export default Landing;
