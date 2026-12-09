import { useState, useEffect } from "react"
import serviceCountries from './services/countries'

const Countries = ({countries, setCountries}) => (
  <>
    {countries.length === 1 
    ? <CountryInfo country={countries[0]}/>
    :countries.map((country) => 
      <div key={country.name.official}>
        {country.name.common}
        <button onClick={()=>setCountries([country])}>
          Show
        </button>
      </div>)}
  </>
)

const CountryInfo = ({country}) => (
  <>
    <h1>{country.name.common}</h1>
    <div>Capital {country.capital}</div>
    <div>Area {country.area}</div>
    <h2>Languages</h2>
    <ul>
      {Object.values(country.languages).map((language) => <li key={language}>{language}</li>)}
    </ul>
    <img src={country.flags.png} alt={country.flags.alt} />
  </>
)

const App = () => {
  const [countrySearch, setCountrySearch] = useState('')
  const [allCountries, setAllCountries] = useState([])
  const [countries, setCountries] = useState([])

  useEffect(() => {
    serviceCountries
      .getAll()
      .then(allCountries => {
        setAllCountries(allCountries)
        setCountries(allCountries)
      })
  }, [])

  const handleCountrySearchChange = (event) => {
    setCountrySearch(event.target.value)
    setCountries(allCountries.filter(
      (country) => country.name.common.toLowerCase().includes(event.target.value.toLowerCase())
    ))
  }

  return (
    <div>
      find countries 
      <input value={countrySearch} onChange={handleCountrySearchChange}/>
      {
        countries.length > 10
        ? <p>Too many matches, specify another filter</p>
        : <Countries countries={countries} setCountries={setCountries}/>
      }
    </div>
  )
}

export default App