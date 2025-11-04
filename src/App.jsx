import React, { useEffect, useState } from 'react'
import Cards from './components/Cards'

const App = () => {

        const [meals , setMeals] = useState([])
        const [loading, setLoading] = useState(true)
        const [error , setError] = useState (null)


  // https://www.themealdb.com/api/json/v1/1/search.php?s=


      useEffect( ()=>{

        fetch("https://www.themealdb.com/api/json/v1/1/search.php?s=")
        .then((response)=> response.json())
        .then(data => {
          setMeals(data.meals || []);
          setLoading(false)
        })
        .catch(err => {
              console.log(err.message)
              setError(err)
              setLoading(false)
        }) 

        // console.log(fetch("https://www.themealdb.com/api/json/v1/1/search.php?s="))
      }, [])

      // console.log(meals)

  return (
    <section className='min-h-screen bg-gray-100 px-5'>
      
            <div className='text-center bg-blue-500 text-white py-6 '>

              <h1 className='text-2xl font-bold'>Working with APIs (Data Fetching) with the Meal DB project</h1>

            </div>

            <div className='container mx-auto py-8'>

                  {
                    loading && <p className='text-center text-blue-500'>Loading....</p>
                  }

                  {
                    error && <p className='text-center text-red-500'> Something went wrong!</p>
                  }
                  
                  <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6'>
                      {
                        meals.map((meal , index)=> (
                          // <div key={index}>{meal.strMeal}</div>

                          <Cards key={index} meal={meal}/> 
                        ))
                      }
                  </div>
            </div>
      
      </section>
  )
}

export default App 