import React from "react";

const Navbar = () => {
  return (
    <nav className="bg-black text-white flex justify-between items-center px-6 py-4 shadow-md rounded-xl">
      <h1 className="text-2xl font-bold">Programmer Cat Quiz🐾</h1>
      <div className="flex gap-4">
        <button className="hover:text-pink-400 transition">Home</button>
      </div>
    </nav>
  );
};

export default Navbar;
