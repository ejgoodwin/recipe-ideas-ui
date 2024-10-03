import { useEffect } from 'react';
import { fetchRandomMeal, fetchSearchMeal } from '../data/TheMealDBApi';

const TestComponent = () => {
  useEffect(() => {
    fetchRandomMeal();
    fetchSearchMeal('chicken');
  });
  return <></>;
};

export default TestComponent;
