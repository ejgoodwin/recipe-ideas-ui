import { useState } from 'react';
import { fetchRandomMeal } from '../data/TheMealDBApi';

export const RandomMealGenerator = () => {
  const [mealData, setMealData] = useState<any[]>([]);

  const handleClick = async () => {
    const randomMeal = await fetchRandomMeal();
    setMealData(randomMeal);
  };

  if (!mealData) {
    return null;
  }

  return (
    <div className='random-meal-generator' style={{ paddingTop: '20px' }}>
      <div className='random-meal-generator__header'>
        <h1 className='text-2xl/7 font-bold mb-3'>
          Let us pick a meal for you
        </h1>
        <button
          className='bg-lime-400 hover:bg-lime-300 font-bold py-2 px-4 rounded'
          onClick={handleClick}
        >
          {mealData.length > 0 ?
            "I don't fancy that, try again"
          : 'Suggest a random meal'}
        </button>
      </div>
      <div>
        {mealData.map((meal) => (
          <div className='meal-container'>
            <div>
              <h3>{meal.strMeal}</h3>
              <p>{meal.strInstructions}</p>
            </div>
            <img
              src={meal.strMealThumb}
              alt={meal.strMeal}
              style={{ maxWidth: '400px' }}
            />
          </div>
        ))}
      </div>
    </div>
  );
};

export default RandomMealGenerator;
