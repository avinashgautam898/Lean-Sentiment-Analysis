import React, { useState } from "react";
import "./Welcome.css";

function Welcome({ nextStep }) {
  const [storyIndex, setStoryIndex] = useState(0);

  const stories = [
    {
      text: "Anna went to the park and enjoyed playing with her friends.",
      highlights: [
        { word: "enjoyed", type: "positive" },
        { word: "friends", type: "positive" }
      ],
      explanation: "This story has positive words like 'enjoyed' and 'friends', so the mood is Happy."
    },
    {
      text: "Tom lost his homework and felt very disappointed.",
      highlights: [
        { word: "lost", type: "negative" },
        { word: "disappointed", type: "negative" }
      ],
      explanation: "Words like 'lost' and 'disappointed' are negative, so the mood is Sad."
    },
    {
      text: "Lily walked to school and saw many trees.",
      highlights: [],
      explanation: "This story is neutral as there are no strongly positive or negative words."
    }
  ];

  const nextStory = () => {
    if (storyIndex < stories.length - 1) setStoryIndex(storyIndex + 1);
  };

  const prevStory = () => {
    if (storyIndex > 0) setStoryIndex(storyIndex - 1);
  };

  const renderHighlightedText = () => {
    const words = stories[storyIndex].text.split(" ");
    return words.map((word, index) => {
      const highlight = stories[storyIndex].highlights.find(h => h.word === word);
      if (highlight) return <span key={index} className={`highlight ${highlight.type}`}>{word} </span>;
      return <span key={index}>{word} </span>;
    });
  };

  return (
    <div className="welcome">
      <h1 className="fade-in">Learn Sentiment Analysis with Stories</h1>
      
      <div className="story-container slide-in">
        <p className="story-text">{renderHighlightedText()}</p>
        <p className="story-explanation fade-in">{stories[storyIndex].explanation}</p>
      </div>

      <div className="story-buttons fade-in">
        <button onClick={prevStory} disabled={storyIndex === 0}>Previous</button>
        {storyIndex < stories.length - 1 ? (
          <button onClick={nextStory}>Next Story</button>
        ) : (
          <button onClick={nextStep}>Start Learning</button>
        )}
      </div>
    </div>
  );
}

export default Welcome;
