import React from "react";

function Result({ score, restart }) {
  return (
    <div className="quiz-result">
      <h2>Quiz Result</h2>
      <p>You answered {score} out of 3 correctly!</p>
      {score === 3 
        ? <p> Excellent! You understand sentiment analysis well!</p>
        : <p> Good try! Review the learning section and try again.</p>
      }
      <button onClick={restart}>Restart Learning</button>
    </div>
  );
}

export default Result;
