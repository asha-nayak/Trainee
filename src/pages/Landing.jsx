import React from 'react'
import { Link } from "react-router-dom";

function Landing() {
  return (
    <div className="h-screen flex flex-col justify-center items-center text-center bg-yellow-400">
      
        <h1 className="text-5xl font-bold mb-4 text-black"> Foodie 🍔</h1>
        <p className="text-lg mb-6 max-w-xl text-black">Welcome to Foodie! Discover the best food in town, made fresh and delivered fast. </p>
        <Link to="/home">
        <button className="bg-black text-white px-6 py-3 rounded-lg hover:bg-gray-800">
          Explore Now
        </button>
      </Link>
      <p className="text-sm text-black mt-4">New User?</p>

      <Link to="/Signup">
      <button>Signup</button>
      </Link>
    </div>
  )
}

export default Landing