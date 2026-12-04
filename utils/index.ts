export async function fetchCars() {
  const headers = {
    "x-rapidapi-key": "68def6f4a4msha15b60122dd7eb5p1704bejsn36fbc4d46505",
    "x-rapidapi-host": "cars-by-api-ninjas.p.rapidapi.com",
  };

  const response = await fetch(
    "https://cars-by-api-ninjas.p.rapidapi.com/v1/cars?model=corolla",
    { headers: headers }
  );

  const result = await response.json();

  return result;
}
