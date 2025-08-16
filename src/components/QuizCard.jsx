import React from "react";

const QuizCard = ({ question, options, selectOption, selected }) => {
  return (
    <div className="bg-gray-800 p-6 rounded-2xl shadow-lg max-w-xl mx-auto mt-10">
      <h2 className="text-xl font-semibold mb-6">{question}</h2>
      <div className="flex flex-col gap-4">
        {options.map((opt, idx) => (
          <button
            key={idx}
            onClick={() => selectOption(opt)}
            className={`p-4 rounded-lg text-left border-2 border-transparent 
              hover:border-pink-400 transition
              ${selected === opt ? "border-pink-400 bg-gray-700" : ""}`}
          >
            {opt}
          </button>
        ))}
      </div>
    </div>
  );
};

export default QuizCard;
