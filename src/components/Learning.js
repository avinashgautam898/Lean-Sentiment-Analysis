import React, { useState } from "react";
import Sentiment from "sentiment";

const sentiment = new Sentiment();

function Learning({ nextStep }) {
  const [sentence, setSentence] = useState("");
  const [highlightedText, setHighlightedText] = useState([]);
  const [mood, setMood] = useState("");
  const [score, setScore] = useState(0);

  const analyzeSentence = () => {
    const analysis = sentiment.analyze(sentence);
    setScore(analysis.score);

    if (analysis.score > 0) setMood(" Happy!");
    else if (analysis.score < 0) setMood("Sad!");
    else setMood(" Neutral!");

    const words = sentence.split(" ");
    const highlighted = words.map((word, index) => {
      const wordScore = sentiment.analyze(word).score;
      if (wordScore > 0) return <span key={index} className="positive">{word} </span>;
      else if (wordScore < 0) return <span key={index} className="negative">{word} </span>;
      else return <span key={index}>{word} </span>;
    });
    setHighlightedText(highlighted);
  };

  return (
    <div className="learning">
      <h2>Try it yourself!</h2>
      <input 
        type="text" 
        value={sentence} 
        onChange={(e) => setSentence(e.target.value)} 
        placeholder="Type a sentence..."
      />
      <button onClick={analyzeSentence}>Check Mood</button>

      {mood && (
        <div className="result">
          <h3>{mood}</h3>
          <p>Score: {score}</p>
          <p>Positive words: green, Negative words: red</p>
          <p>{highlightedText}</p>
        </div>
      )}

      <div className="examples">
        <h4>Example sentences:</h4>
        <ul>
          <li>"I love my dog!"</li>
          <li>"I am sad today."</li>
          <li>"It is a normal day."</li>
        </ul>
      </div>

      <button onClick={nextStep}>Take Mini Quiz</button>
    </div>
  );
}

export default Learning;
