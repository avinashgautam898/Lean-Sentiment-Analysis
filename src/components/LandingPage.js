import React from "react";
import "./LandingPage.css";

function LandingPage({ startLearning }) {
  return (
    <div className="landing-page">
      <div className="overlay">
        <h1 className="title">Learn Sentiment Analysis With Me</h1>
        <p className="intro">
          In this web app, you will learn:<br />
          1 How computers can understand feelings in sentences.<br />
          2 How to identify Happy, Sad, and Neutral moods.<br />
          3 Practice analyzing sentences yourself.<br />
          4 Test your understanding with a fun mini-quiz.
        </p>
        <button className="start-button" onClick={startLearning}>Start Learning</button>
      </div>
    </div>
  );
}

export default LandingPage;
