import React from 'react';
import "./about.css";
import AboutImg from "../../assets/ali.jpg";
import CV from "../../assets/CV.pdf";
import Info from './Info';

const About = () => {
  return (
    <section className="about section" id="about">
      <h2 className="section__title">About Me</h2>
      <span className="section__subtitle">My Introduction</span>

      <div className="about__container container grid">
        <img src={AboutImg} alt="Monish Ali" className="about__img" />

        <div className="about__data">
          <Info />

          <p className="about__description">
            I am <b>Monish Ali</b>, a dedicated and detail-oriented <b>Full Stack Web Developer</b> 
            from <b>New Ashok Nagar, Delhi (110018)</b>. I hold a 
            <b> Bachelor of Technology (B.Tech)</b> in <b>Computer Science and Engineering </b> 
            from <b>Rajshree Institute of Management & Technology, Bareilly</b>, affiliated with 
            <b> Dr. A.P.J. Abdul Kalam Technical University (AKTU)</b>.
            <br />
            I have completed <b>Java Full Stack Web Development Training</b> from 
            <b> CETPA Infotech Pvt. Ltd., Noida (Sector-2)</b>, where I gained hands-on 
            experience in both frontend and backend technologies including 
            <b> HTML, CSS, JavaScript, React.js, Java, Spring Boot, Hibernate, and MySQL</b>.
            <br />
            I am passionate about developing responsive, user-friendly, and scalable web applications. 
            My goal is to continuously enhance my technical expertise and contribute effectively 
            to innovative software development projects as a professional Full Stack Developer.
          </p>

          <a download href={CV} className="button button--flex">
            Download CV
            <svg
              className="button__icon"
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
            >
              <path 
                d="M12 16L8 12H11V4H13V12H16L12 16ZM20 18H4V20H20V18Z" 
                fill="var(--container-color)"
              />
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
};

export default About;
