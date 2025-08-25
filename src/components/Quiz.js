import React, { useState } from "react";

const quizQuestions = [
  { id: 1, question: "The sentence 'I love ice cream!' is:", options: ["Happy", "Sad", "Neutral"], correct: "Happy" },
  { id: 2, question: "The sentence 'I am sad because it is raining.' is:", options: ["Happy", "Sad", "Neutral"], correct: "Sad" },
  { id: 3, question: "The sentence 'I went to school.' is:", options: ["Happy", "Sad", "Neutral"], correct: "Neutral" },
  {id:4,question:"The sentence 'i love travelling in flight'.is",options:["Happy","Sad","Neutral"],correct:"Happy"}
];

function Quiz({ nextStep, setQuizScore }) {
  const [quizAnswers, setQuizAnswers] = useState({});

  const handleQuizAnswer = (id, answer) => {
    setQuizAnswers({ ...quizAnswers, [id]: answer });
  };

  const submitQuiz = () => {
    let correctCount = 0;
    quizQuestions.forEach(q => {
      if (quizAnswers[q.id] === q.correct) correctCount++;
    });
    setQuizScore(correctCount);
    nextStep();
  };

  return (
    <div className="quiz">
      <h2>Mini Quiz</h2>
      {quizQuestions.map(q => (
        <div key={q.id} className="quiz-question">
          <p>{q.question}</p>
          {q.options.map(opt => (
            <button 
              key={opt} 
              className={quizAnswers[q.id] === opt ? "selected" : ""}
              onClick={() => handleQuizAnswer(q.id, opt)}
            >
              {opt}
            </button>
          ))}
        </div>
      ))}
      <button onClick={submitQuiz}>Submit Quiz</button>
    </div>
  );
}

export default Quiz;
