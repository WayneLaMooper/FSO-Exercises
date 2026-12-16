import { useState, useEffect } from "react";
import Person from "./components/Person";
import Notification from "./components/Notification";
import servicePersons from "./services/persons";

const Header = ({ text }) => <h2>{text}</h2>;

const Input = ({ text, value, onChange }) => (
  <div>
    {text} <input value={value} onChange={onChange} />
  </div>
);

const Form = ({ persons, setPersons, setAddMessage, setColor }) => {
  const [newName, setNewName] = useState("");
  const [newNumber, setNewNumber] = useState("");

  const addName = (event) => {
    event.preventDefault();
    if (persons.find((person) => person.name === newName)) {
      if (
        window.confirm(
          `${newName} is already added to phonebook, replace the old number with a new one?`,
        )
      ) {
        const updatePerson = {
          ...persons.find((person) => person.name === newName),
          number: newNumber,
        };

        servicePersons
          .update(updatePerson)
          .then((response) => {
            setPersons(
              persons.map((person) =>
                person.id === response.id ? response : person,
              ),
            );
            setNewName("");
            setNewNumber("");
            setColor("green");
            setAddMessage(
              `Updated ${response.name}'s number to ${response.number}`,
            );
            setTimeout(() => setAddMessage(null), 5000);
          })
          .catch((error) => {
            setPersons(
              persons.filter((person) => person.id !== updatePerson.id),
            );
            setNewName("");
            setNewNumber("");
            setColor("red");
            setAddMessage(
              `Information of ${updatePerson.name} has already been removed from server`,
            );
            setTimeout(() => setAddMessage(null), 5000);
          });
      }
    } else {
      const newPerson = { name: newName, number: newNumber };
      servicePersons
        .create(newPerson)
        .then((response) => {
          setPersons(persons.concat(response));
          setNewName("");
          setNewNumber("");
          setColor("green");
          setAddMessage(`Added ${response.name}`);
          setTimeout(() => setAddMessage(null), 5000);
        })
        .catch((error) => {
          setColor("red");
          setAddMessage(error.response.data.error);
        });
    }
  };

  const handleNameChange = (event) => {
    setNewName(event.target.value);
  };

  const handleNumberChange = (event) => {
    setNewNumber(event.target.value);
  };

  return (
    <form>
      <Input text="name:" value={newName} onChange={handleNameChange} />
      <Input text="number:" value={newNumber} onChange={handleNumberChange} />
      <div>
        <button type="submit" onClick={addName}>
          add
        </button>
      </div>
    </form>
  );
};

const Persons = ({ persons, setPersons, newFilter }) => {
  const removePerson = (person) => {
    if (window.confirm(`Delete ${person.name}?`)) {
      servicePersons.remove(person.id).then(() => {
        setPersons(persons.filter((notGone) => notGone.id !== person.id));
      });
    }
  };

  return (
    <div>
      {persons
        .filter((person) =>
          person.name.toLowerCase().includes(newFilter.toLowerCase()),
        )
        .map((person) => (
          <div key={person.id}>
            <Person person={person} />
            <button onClick={() => removePerson(person)}>delete</button>
          </div>
        ))}
    </div>
  );
};

const App = () => {
  const [persons, setPersons] = useState([]);
  const [newFilter, setNewFilter] = useState("");
  const [addMessage, setAddMessage] = useState(null);
  const [color, setColor] = useState(null);

  useEffect(() => {
    servicePersons.getAll().then((response) => {
      setPersons(response);
    });
  }, []);

  const handleFilterChange = (event) => {
    setNewFilter(event.target.value);
  };

  return (
    <div>
      <Header text="Phonebook" />
      <Notification message={addMessage} color={color} />
      <Input
        text="filter shown with"
        value={newFilter}
        onChange={handleFilterChange}
      />
      <Header text="add a new" />
      <Form
        persons={persons}
        setPersons={setPersons}
        setAddMessage={setAddMessage}
        setColor={setColor}
      />
      <Header text="Numbers" />
      <Persons
        persons={persons}
        setPersons={setPersons}
        newFilter={newFilter}
      />
    </div>
  );
};

export default App;
