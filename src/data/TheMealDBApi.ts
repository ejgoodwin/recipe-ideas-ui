const apiKey = 1;
const PATH = `https://www.themealdb.com/api/json/v1/${apiKey}`;

export const fetchRandomMeal = async () => {
  try {
    const response = await fetch(`${PATH}/random.php`);
    const json = await response.json();
    console.log(json);
    return json.meals;
  } catch (error) {
    console.error(error);
  }
};

export const fetchSearchMeal = async (searchTerm: string) => {
  try {
    const response = await fetch(`${PATH}/search.php?s=${searchTerm}`);
    const json = await response.json();
    console.log(json);
  } catch (error) {
    console.error(error);
  }
};
