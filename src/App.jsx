// src/App.jsx
import React, { useState } from "react";
import {  Routes, Route, useNavigate } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Quiz from "./pages/Quiz";
import Result from "./pages/Result";

const App = () => {
  const navigate = useNavigate();
  const [score, setScore] = useState(0);
  const [totalQuestions, setTotalQuestions] = useState(0);

  const startQuiz = () => {
    setScore(0);
    navigate("/quiz");
  };

  const finishQuiz = (finalScore) => {
    setScore(finalScore);
    setTotalQuestions(5); 
    navigate("/result");
  };

  const retakeQuiz = () => {
    setScore(0);
    navigate("/");
  };

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navbar />
      <Routes>
        <Route path="/" element={<Home startQuiz={startQuiz} />} />
        <Route path="/quiz" element={<Quiz finishQuiz={finishQuiz} />} />
        <Route
          path="/result"
          element={<Result score={score} total={totalQuestions} retake={retakeQuiz} />}
        />
      </Routes>
    </div>
  );
};


export default App;
