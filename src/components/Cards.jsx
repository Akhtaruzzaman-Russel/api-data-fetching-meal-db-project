import React from 'react'

const Cards = ({meal}) => {
  return (

    <div className='bg-white rounded-lg shadow-md overflow-hidden'>
        
       <img src={meal?.strMealThumb} alt="meal Image" className='w-full h-48 md:h-56 object-cover hover:scale-105 transition-all duration-200 cursor-pointer'/>

       <div className='p-4'>
                <h2 className='text-lg font-semibold text-gray-800'> {meal.strMeal}</h2>
                <p className='text-sm text-gray-700 mt-2'>{meal.strInstructions.slice(0, 80)}...</p>
                <a href="#" className='block mt-4 text-blue-500 hover:underline'>Learn More</a>
       </div>
        
        
        </div>
  )
}

export default Cards 