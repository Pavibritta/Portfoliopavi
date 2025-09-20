import React from "react";
import "./Home.css";
import pavi from "./images/pavithraph.png";

const Home = () => {
  return (
    <section className="homecontainer container-fluid">
      <div className="row align-items-center">
        {/* Text Section */}
        <div className="col-lg-7 col-sm-12 content">
          <h1>
            Hello, I'm <span className="highlight">Pavithra</span>
          </h1>
          <h2 className="role">Frontend Developer</h2>
          <p className="intro">
            I build responsive and user-friendly websites using{" "}
            <strong>HTML, CSS, Bootstrap, JavaScript,</strong> &{" "}
            <strong>React</strong>.
          </p>
          <div className="buttons">
            <a href="#projects" className="btn btn-primary">
              View Projects
            </a>
            <a href="#contact" className="btn btn-primary">
              Contact Me
            </a>
          </div>
        </div>

        {/* Image Section */}
        <div className="col-lg-5 col-sm-12 imagediv text-center">
          <img src={pavi} alt="Pavithra" className="profile-img" />
        </div>
      </div>
    </section>
  );
};

export default Home;
