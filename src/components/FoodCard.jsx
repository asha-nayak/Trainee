import React from 'react'

function FoodCard(props) {
  return (
    <div className="bg-white rounded-lg shadow-md p-4 flex flex-col items-center text-center w-full">
     <h2 className="text-lg sm:text-xl font-semibold mb-2 text-black "> name : {props.name}</h2>
      <p className="text-red mb-3"> Price: {props.price}</p>
      <button onClick={()=>alert("order successfull✅")} className="w-full sm:w-auto bg-black text-white px-4 py-2 rounded hover:bg-gray-800"
>
        Order Now
      </button>
    </div>
  )
}

export default FoodCard
