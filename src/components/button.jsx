import React from "react";

const Button = ({ text, onClick }) => (
  <button
    onClick={onClick}
    className="bg-pink-400 text-white px-6 py-3 rounded-xl mt-6 hover:bg-pink-500 transition"
  >
    {text}
  </button>
);

export default Button;
