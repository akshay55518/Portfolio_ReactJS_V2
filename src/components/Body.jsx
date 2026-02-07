import React from "react";
import "../css/Body.css";

const Body = () => {
  return (
    <section className="hero" id="home">
      <video
        autoPlay
        loop
        muted
        playsInline
        className="back-video"
        poster="./video-poster.jpg"
      >
        <source src="./video.mp4" type="video/mp4" />
        Your browser does not support the video tag.
      </video>

      <div className="content">
        <h1 className="main-title">
          AKSHAY <span className="accent-text">E</span>
        </h1>
        <div className="subtitle-container">
          <p className="subtitle typing-animation">Python Developer | Web Modernizer</p>
        </div>

        <a href="./resume.pdf" download className="resume-button">
          Get Resume <span className="arrow">↓</span>
        </a>
      </div>
    </section>
  );
};

export default Body;
