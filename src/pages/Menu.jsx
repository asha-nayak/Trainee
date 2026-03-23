import FoodCard from "../components/FoodCard";
import React from 'react'

function Menu() {
  return (
  
      
    <div className="p-5 text-center">
      
        <h1 className=" text-4xl font-bold text-center my-4 text-red-400 "> These are our menu </h1>
        <div className="flex flex-wrap justify-center gap-6 bg-yellow-100 ">
        <FoodCard name="pizza" price="199"/>
        <FoodCard name="burger" price="199"/>
        <FoodCard name="pasta" price="199"/>
        <FoodCard name="nudles" price="199"/>
        <FoodCard name="salad" price="199"/>
        <FoodCard name="cheese" price="199"/>


</div>
    </div>
  );
}

export default Menu;