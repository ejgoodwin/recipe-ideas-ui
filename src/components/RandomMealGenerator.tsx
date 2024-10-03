import { useEffect, useState } from 'react';
import { fetchRandomMeal } from '../data/TheMealDBApi';

export const RandomMealGenerator = () => {
  const [mealData, setMealData] = useState<any[]>([]);

  useEffect(() => {
    fetchRandomMeal().then((res) => setMealData(res));
  }, []);

  const handleClick = () => {
    fetchRandomMeal().then((res) => setMealData(res));
  };

  if (!mealData) {
    return null;
  }

  return (
    <div style={{ marginTop: '20px' }}>
      <button onClick={handleClick}>Random meal</button>
      <div>
        {mealData.map((meal) => (
          <>
            <img
              src={meal.strMealThumb}
              alt={meal.strMeal}
              style={{ maxWidth: '400px' }}
            />
            <h3>{meal.strMeal}</h3>
            <p>{meal.strInstructions}</p>
          </>
        ))}
      </div>
    </div>
  );
};

export default RandomMealGenerator;
