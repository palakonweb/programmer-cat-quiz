import React from "react";

const ProgressBar = ({ current, total }) => {
  const progress = (current / total) * 100;
  return (
    <div className="bg-gray-700 h-4 rounded-full w-full mt-4">
      <div
        className="bg-pink-400 h-4 rounded-full transition-all"
        style={{ width: `${progress}%` }}
      ></div>
    </div>
  );
};

export default ProgressBar;
