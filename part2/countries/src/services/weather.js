import axios from "axios";

const baseURL = "https://api.openweathermap.org/data/2.5";
const api_key = import.meta.env.VITE_SOME_KEY;

const getWeather = (latlng) => {
  const lat = latlng[0];
  const lng = latlng[1];
  return axios
    .get(
      `${baseURL}/weather?lat=${lat}&lon=${lng}&appid=${api_key}&units=metric`,
    )
    .then((response) => response.data);
};

export default { getWeather };
