import React, { useState } from "react";
import LandingPage from "./components/LandingPage";
import Welcome from "./components/Welcome";
import Learning from "./components/Learning";
import Quiz from "./components/Quiz";
import Result from "./components/Result";
import "./App.css";

function App() {
  const [step, setStep] = useState(0); // 0 = landing, 1 = welcome, 2 = learning, 3 = quiz, 4 = result
  const [quizScore, setQuizScore] = useState(null);

  return (
    <div className="app">
      {step === 0 && <LandingPage startLearning={() => setStep(1)} />}
      {step === 1 && <Welcome nextStep={() => setStep(2)} />}
      {step === 2 && <Learning nextStep={() => setStep(3)} />}<br/>
      {step === 3 && <Quiz nextStep={() => setStep(4)} setQuizScore={setQuizScore} />}
      {step === 4 && <Result score={quizScore} restart={() => setStep(0)} />}
    </div>
  );
}

export default App;
