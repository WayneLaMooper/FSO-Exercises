import { useState, useEffect } from 'react'
import axios from 'axios'

const Header = ({text}) => <h2>{text}</h2>

const Input = ({text, value, onChange}) => (
  <div>
    {text} <input value={value} onChange={onChange}/>
  </div>
)

const Form = ({persons, setPersons}) => {
  const [newName, setNewName] = useState('')
  const [newNumber, setNewNumber] = useState('')

  const addName = (event) => {
    event.preventDefault()

    if (persons.find((person) => person.name === newName)) {
      alert(`${newName} is already added to phonebook`)
    }
    else {
      axios
        .post('http://localhost:3001/persons', { name: newName, number: newNumber})
        .then(response => {
          setPersons(persons.concat(response.data))
          setNewName('')
          setNewNumber('')
        })
    }
  }

  const handleNameChange = (event) => {
    setNewName(event.target.value)
  }

  const handleNumberChange = (event) => {
    setNewNumber(event.target.value)
  }

  return (
    <form>
      <Input text='name:' value={newName} onChange={handleNameChange}/>
      <Input text='number:' value={newNumber} onChange={handleNumberChange}/>
      <div>
        <button type="submit" onClick={addName}>add</button>
      </div>
    </form>
  )
}

const Persons = ({persons, newFilter}) =>
  <div>{
    persons.filter(
        (person) => person.name.toLowerCase().includes(newFilter.toLowerCase())
      ).map(
        (person) => <div key={person.id}>{person.name} {person.number}</div>
      )}
  </div>

const App = () => {
  const [persons, setPersons] = useState([]) 
  const [newFilter, setNewFilter] = useState('')

  useEffect(() => {
    axios
      .get('http://localhost:3001/persons')
      .then(response => {
        setPersons(response.data)
      })
  }, [])

  const handleFilterChange = (event) => {
    setNewFilter(event.target.value)
  }

  return (
    <div>
      <Header text='Phonebook'/>
      <Input text='filter shown with' value={newFilter} onChange={handleFilterChange}/>
      <Header text='add a new'/>
      <Form persons={persons} setPersons={setPersons}/>
      <Header text='Numbers'/>
      <Persons persons={persons} newFilter={newFilter}/>
    </div>
  )
}

export default App