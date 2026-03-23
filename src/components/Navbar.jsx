import React from "react";
import { Link } from "react-router-dom";
function Navbar() {
  return (
    <div className=" flex justify-between items-center bg-black text-white px-6 py-4">
      <div className="flex gap-6">
        <Link to="/home">Home</Link>
        <Link to="/menu">Menu</Link>
        <Link to="/contact">Contact</Link>
      </div>
    </div>
  );
}

export default Navbar;
