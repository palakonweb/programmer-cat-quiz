import React from "react";
import Button from "../components/button";
import herobg from "../components/herobg.png"; // ✅ correct relative import

const Home = ({ startQuiz }) => {
  return (
    <div
      className="min-h-screen bg-black text-white flex flex-col justify-center items-center relative bg-cover bg-center"
      style={{ backgroundImage: `url(${herobg})` }}
    >
      {/* Overlay to make text readable */}
      <div className="absolute inset-0 bg-black/50"></div>

      {/* Content */}
      <div className="relative z-10 text-center px-4">
        <h1 className="text-4xl md:text-5xl font-bold mb-4 drop-shadow-lg">
          Programmer Cat Quiz
        </h1>
        <h4 className="text-lg md:text-xl font-semibold mb-6">
          Are You a Cat Programmer?
        </h4>
        <Button text="Start Meow" onClick={startQuiz} />
      </div>
    </div>
  );
};

export default Home;
