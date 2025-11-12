import React, { useState } from "react";
import "./certificate.css";

const Certificate = () => {
  const [active, setActive] = useState(null);

  const certificates = [
    {
      id: 1,
      title: "Java JSE Certification",
      organization: "E-School, Bareilly",
      description:
        "Completed Core Java (JSE) training covering OOP concepts, exception handling, collections, and file handling.",
      year: "2023",
      logo: "🎓", // Option 1: emoji icon
    },
    {
      id: 2,
      title: "Java Full-Stack Web Developer",
      organization: "CETPA Infotech Pvt. Ltd, Noida Sector 02",
      description:
        "Hands-on full-stack training using Java, Spring Boot, MySQL, React.js, REST APIs, and deployment techniques.",
      year: "2024",
      // logo: "💻", // emoji option
      logo: "/image/Java.png", // Option 2: add logo image (put inside public/certificates folder)
    },
  ];

  const toggleCertificate = (id) => {
    setActive(active === id ? null : id);
  };

  return (
    <section className="certificate section" id="certificate">
      <h2 className="section__title">Certificates</h2>
      <span className="section__subtitle">My Achievements</span>

      <div className="certificate__container container">
        {certificates.map(({ id, title, organization, description, year, logo }) => (
          <div
            className={`certificate__card ${active === id ? "active" : ""}`}
            key={id}
          >
            <div
              className="certificate__header"
              onClick={() => toggleCertificate(id)}
            >
              <div className="certificate__title-box">
                {/* If logo is emoji */}
                {logo && logo.startsWith("/") ? (
                  <img
                    src={logo}
                    alt="logo"
                    className="certificate__logo"
                  />
                ) : (
                  <span className="certificate__emoji">{logo}</span>
                )}
                <h3 className="certificate__title">{title}</h3>
              </div>

              <span className="certificate__icon">
                {active === id ? "−" : "+"}
              </span>
            </div>

            {active === id && (
              <div className="certificate__content">
                <h4 className="certificate__org">{organization}</h4>
                <p className="certificate__desc">{description}</p>
                <span className="certificate__year">{year}</span>
              </div>
            )}
          </div>
        ))}
      </div>
    </section>
  );
};

export default Certificate;
