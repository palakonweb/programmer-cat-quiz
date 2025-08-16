import React from "react";
import ScoreChart from "../components/Scorechart";
import Button from "../components/button";

const Result = ({ score, total, retake }) => {
  return (
    <div className="min-h-screen bg-gray-900 text-white flex flex-col items-center justify-center">
      <h1 className="text-3xl font-bold mb-4">Your Score: {score} / {total}</h1>
      <ScoreChart correct={score} wrong={total - score} />
      <Button text="Retake Quiz" onClick={retake} />
    </div>
  );
};

export default Result;
