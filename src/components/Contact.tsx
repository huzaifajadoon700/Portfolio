import { MdArrowOutward, MdCopyright } from "react-icons/md";
import "./styles/Contact.css";
import { links, profile } from "../data/portfolio";

const socials = [
  { name: "GitHub", href: links.github },
  { name: "LinkedIn", href: links.linkedin },
  { name: "Fiverr", href: links.fiverr },
];

const Contact = () => {
  return (
    <div className="contact-section section-container" id="contact">
      <h2 className="section-heading">Contact</h2>
      <div className="contact-flex">
        <a
          href={`mailto:${links.email}`}
          className="contact-email"
          data-cursor="disable"
        >
          {links.email}
        </a>
        <div className="contact-links">
          {socials.map((social) => (
            <a
              key={social.name}
              href={social.href}
              target="_blank"
              rel="noreferrer"
              data-cursor="disable"
              className="contact-social"
            >
              {social.name} <MdArrowOutward />
            </a>
          ))}
        </div>
      </div>
      <p className="contact-footer">
        <MdCopyright /> 2026 {profile.firstName} {profile.lastName}
      </p>
    </div>
  );
};

export default Contact;
