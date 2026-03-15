import { useState } from 'react';
import { fetchRandomMeal } from '../data/TheMealDBApi';

const parseInstructions = (instructions: string): string[] =>
  instructions
    .replace(/^(step\s*)?\d+\.?\s*/gim, '')
    .split(/\r?\n|\.\s+/)
    .map((s) => s.trim())
    .filter((s) => s.length > 0);

export const RandomMealGenerator = () => {
  const [mealData, setMealData] = useState<any[]>([]);

  const handleClick = async () => {
    const randomMeal = await fetchRandomMeal();
    setMealData(randomMeal);
    console.log({ mealData });
  };

  if (!mealData) {
    return null;
  }

  return (
    <div className='random-meal-generator' style={{ paddingTop: '20px' }}>
      <div className='random-meal-generator__header text-center'>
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
          <div className='flex items-start bg-white gap-3 mt-4 p-5'>
            <div>
              <h3 className='text-2xl mb-3'>{meal.strMeal}</h3>
              <ul className='list-disc pl-4'>
                {parseInstructions(meal.strInstructions).map((step, i) => (
                  <li className='mb-2' key={i}>
                    {step}
                  </li>
                ))}
              </ul>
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
