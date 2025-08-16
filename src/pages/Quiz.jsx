import React, { useState, useEffect } from "react";
import { getQuestions } from "../gemini";
import "../quiz.css"; // Assuming you have a CSS file for styling
const Quiz = () => {
  const [questions, setQuestions] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [showResult, setShowResult] = useState(false);

  useEffect(() => {
    const loadQuestions = async () => {
      const qArr = await getQuestions();
      setQuestions(qArr);
    };
    loadQuestions();
  }, []);

  const handleAnswer = (answer) => {
    if (answer === questions[currentIndex].answer) {
      setScore(score + 1);
    }

    if (currentIndex < questions.length - 1) {
      setCurrentIndex(currentIndex + 1);
    } else {
      setShowResult(true);
    }
  };

  // ✅ Meme logic (you can replace images with your own cat memes)
  const getMeme = () => {
    if (score === 0) {
      return "https://i.pinimg.com/736x/94/31/f1/9431f1b0c764fbadfc2dd0e19cc95716.jpg"; // Meme for 0 score
    } else if (score < 5) {
      return "https://i.pinimg.com/736x/a9/58/34/a9583428c2e926796999408862d8a52e.jpg"; // Meme for <5
    } else if (score < 10) {
      return "https://i.pinimg.com/736x/30/34/e5/3034e54b995350ca5149178e0f96f7e4.jpg"; // Meme for 5–9
    } else {
      return "https://i.pinimg.com/736x/37/f1/7d/37f17d0bf364094c1363efca62efc2b4.jpg"; // Meme for 10/10
    }
  };

  if (showResult) {
    return (
      <div className="quiz-container">
        <div className="glass-card result-card">
          <h1 className="text-2xl font-bold">Quiz Over!</h1>
          <h2 className="text-lg mt-2">
            Score: {score}/{questions.length}
          </h2>
          <img
            src={getMeme()}
            alt="Cat Meme"
            className="meme-img"
          />
        </div>
      </div>
    );
  }

  if (questions.length === 0) return <h1 className="loading">Loading…</h1>;

  // ✅ Progress bar percentage
  const progress = ((currentIndex + 1) / questions.length) * 100;

  return (
    <div className="quiz-container">
      <div className="glass-card">
        {/* Score + Progress */}
        <div className="top-bar">
          <span className="score">Score: {score}</span>
          <div className="progress-bar">
            <div
              className="progress"
              style={{ width: `${progress}%` }}
            ></div>
          </div>
        </div>

        {/* Question */}
        <h2 className="question">{questions[currentIndex].question}</h2>

        {/* Options */}
        <div className="options">
          {questions[currentIndex].options.map((opt, idx) => (
            <button key={idx} className="option-btn" onClick={() => handleAnswer(opt)}>
              {opt}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Quiz;
