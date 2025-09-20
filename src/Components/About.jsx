import React from "react";
import "./About.css";
import { FaDownload } from "react-icons/fa";
import pdf from "./images/pavithra.pdf";

const About = () => {
  return (
    <section className="aboutcontainer container-fluid">
      <div className="row aboutrow align-items-start">
        
        {/* Left Column - Intro & Skills */}
        <div className="col-lg-6 col-sm-12 about-left">
          <h1 className="about-title">About Me</h1>
          <p className="about-text">
            Hello! I'm <strong>Pavithra R</strong>, a passionate{" "}
            <span className="highlight">Frontend Developer</span> with a strong
            foundation in HTML, CSS, JavaScript, React, and Bootstrap.  
            I enjoy crafting responsive, user-friendly interfaces and
            continuously learning modern web technologies.
          </p>

          <h2 className="subtitle">Technologies I Use</h2>
          <ul className="tech-list">
            <li>HTML5, CSS3, JavaScript</li>
            <li>Bootstrap, React.js</li>
            <li>Git & GitHub</li>
          </ul>

          <a href={pdf} download="Pavithra_Resume.pdf" className="resume-btn">
            <FaDownload size={18} style={{ marginRight: "8px" }} />
            Download Resume
          </a>
        </div>

        {/* Right Column - Education & Goal */}
        <div className="col-lg-6 col-sm-12 about-right">
          <h2 className="subtitle">Education</h2>
          <p className="about-text">
            B.E. in Electronics and Communication Engineering  
            <br /> <strong>Anna University</strong>, 2018
          </p>

          <h2 className="subtitle">My Goal</h2>
          <p className="about-text">
            I'm eager to join a team where I can contribute my skills and grow
            as a developer by building impactful digital experiences.
          </p>
        </div>
      </div>
    </section>
  );
};

export default About;
