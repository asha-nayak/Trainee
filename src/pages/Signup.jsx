import React from 'react'
import { Link } from "react-router-dom"

function Signup() {
  return (

    <div className="flex flex-col items-center justify-center h-[90vh] text-center bg-red-100">

         <div className="bg-white p-6 rounded-lg shadow-md w-80">
        <h1 className="text-5xl font-bold mb-4 text-black"> sign Up</h1>
        <input type="text" placeholder="enter your name" className='w-full border p-2 mt-3 mb-3 rounded'/>
        <input type="email" placeholder="enter your email" className='w-full border p-2 mt-3 mb-3 rounded'/>
        <input type="password" placeholder='enter your password' className='w-full border p-2 mb-6 rounded'/>
        <button className="w-full py-3 rounded-lg bg-gradient-to-r from-pink-500 to-red-500 text-white font-semibold hover:from-red-500 hover:to-pink-500 transition-all shadow-md">
        Sign Up</button>
        

        </div>
    </div>
  )
}

export default Signup