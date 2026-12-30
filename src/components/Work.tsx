import { ReactNode } from "react";
import "./styles/Work.css";
import {
  MdAccountBalance,
  MdDashboard,
  MdDescription,
  MdInventory2,
  MdPayments,
  MdPointOfSale,
  MdReceiptLong,
} from "react-icons/md";
import { featuredProjects, moreProjects } from "../data/portfolio";

const moduleIcons: Record<string, ReactNode> = {
  "Live dashboard": <MdDashboard />,
  Sales: <MdPointOfSale />,
  Stock: <MdInventory2 />,
  Invoices: <MdReceiptLong />,
  Accounting: <MdAccountBalance />,
  Payroll: <MdPayments />,
  "CSV and PDF reports": <MdDescription />,
};

const TechTags = ({ items }: { items: string[] }) =>
  items.length > 0 ? (
    <div className="project-tech">
      {items.map((item) => (
        <span key={item}>{item}</span>
      ))}
    </div>
  ) : null;

const Work = () => {
  return (
    <div className="work-section" id="work">
      <div className="work-container section-container">
        <h2 className="section-heading">Projects</h2>
        {featuredProjects.map((project) => (
          <div className="project" key={project.name}>
            <div className="project-info">
              <h3>{project.name}</h3>
              <p className="project-type">{project.type}</p>
              <p>{project.description}</p>
              <TechTags items={project.tech} />
              <p className="project-note">{project.note}</p>
            </div>
            {project.modules && (
              <ul className="project-modules">
                {project.modules.map((name) => (
                  <li key={name}>
                    {moduleIcons[name]}
                    {name}
                  </li>
                ))}
              </ul>
            )}
            {project.image && (
              <img
                className="project-image"
                src={project.image}
                width={1310}
                height={590}
                style={{ height: "auto" }}
                alt={`${project.name} home page`}
              />
            )}
          </div>
        ))}
        <div className="more-projects">
          {moreProjects.map((project) => (
            <div className="more-project" key={project.name}>
              <p className="more-project-label">{project.label}</p>
              <h3>{project.name}</h3>
              <p>{project.description}</p>
              <TechTags items={project.tech} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Work;
