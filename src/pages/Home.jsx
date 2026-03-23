import React from 'react'
import { Link } from "react-router-dom"

function Home() {
  return (
    <div className='flex flex-col items-center justify-center h-[90vh] text-center bg-red-400'>

      <h1 className="text-red-100 text-4xl font-bold ">This is the food website</h1>
        <h1 className='text-lg sm:text-xl md:text-2xl text-black'> Best food in town</h1>
        <p className='text-lg mb-6 max-w-xl text-white'> We serve delicious and fresh food made with love. Enjoy your favorite meals anytime with the best taste in town.</p>

        <Link to="/menu">
        <button className="bg-black text-white px-6 py-2 rounded-lg hover:bg-gray-800">order now</button>
        </Link>
    </div>
  )
}

export default Home;
    
