import { useState, useEffect } from "react";
import serviceCountries from "./services/countries";
import serviceWeather from "./services/weather";

const Countries = ({ countries, setCountries }) => (
  <>
    {countries.length === 1 ? (
      <CountryInfo country={countries[0]} />
    ) : (
      countries.map((country) => (
        <div key={country.name.official}>
          {country.name.common}
          <button onClick={() => setCountries([country])}>Show</button>
        </div>
      ))
    )}
  </>
);

const CountryInfo = ({ country }) => {
  const [weather, setWeather] = useState(null);

  useEffect(() => {
    serviceWeather
      .getWeather(country.capitalInfo.latlng)
      .then((weatherInfo) => {
        console.log(weatherInfo);
        setWeather(weatherInfo);
      });
  }, [country]);

  return (
    <>
      <h1>{country.name.common}</h1>
      <div>Capital {country.capital}</div>
      <div>Area {country.area}</div>
      <h2>Languages</h2>
      <ul>
        {Object.values(country.languages).map((language) => (
          <li key={language}>{language}</li>
        ))}
      </ul>
      <img src={country.flags.png} alt={country.flags.alt} />
      <h2>Weather in {country.capital}</h2>
      {!weather ? null : (
        <>
          <div>Temperature {weather.main.temp} Celsius</div>
          <img
            src={`https://openweathermap.org/payload/api/media/file/${weather.weather[0].icon}.png`}
          />
          <div>Wind {weather.wind.speed} m/s</div>
        </>
      )}
    </>
  );
};

const App = () => {
  const [countrySearch, setCountrySearch] = useState("");
  const [allCountries, setAllCountries] = useState([]);
  const [countries, setCountries] = useState([]);

  useEffect(() => {
    serviceCountries.getAll().then((allCountries) => {
      setAllCountries(allCountries);
      setCountries(allCountries);
    });
  }, []);

  const handleCountrySearchChange = (event) => {
    setCountrySearch(event.target.value);
    setCountries(
      allCountries.filter((country) =>
        country.name.common
          .toLowerCase()
          .includes(event.target.value.toLowerCase()),
      ),
    );
  };

  return (
    <div>
      find countries
      <input value={countrySearch} onChange={handleCountrySearchChange} />
      {countries.length > 10 ? (
        <p>Too many matches, specify another filter</p>
      ) : (
        <Countries countries={countries} setCountries={setCountries} />
      )}
    </div>
  );
};

export default App;
