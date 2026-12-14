const express = require("express");
const morgan = require("morgan");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.static("dist"));
app.use(express.json());

morgan.token("content", (request, response) => {
  return JSON.stringify(request.body);
});

app.use(
  morgan(
    ":method :url :status :res[content-length] - :response-time ms :content",
  ),
);

let notes = [
  {
    id: "1",
    name: "Arto Hellas",
    number: "040-123456",
  },
  {
    id: "2",
    name: "Ada Lovelace",
    number: "39-44-5323523",
  },
  {
    id: "3",
    name: "Dan Abramov",
    number: "12-43-234345",
  },
  {
    id: "4",
    name: "Mary Poppendieck",
    number: "39-23-6423122",
  },
];

app.get("/info", (request, response) => {
  const now = new Date();
  response.send(`
    <p>Phonebook has info for ${notes.length} people</p>
    <p>${now}</p>`);
});

app.get("/api/persons", (request, response) => {
  response.json(notes);
});

app.get("/api/persons/:id", (request, response) => {
  const note = notes.find((n) => n.id === request.params.id);

  if (!note) {
    return response.status(404).end();
  } else {
    response.json(note);
  }
});

app.delete("/api/persons/:id", (request, response) => {
  notes = notes.filter((n) => n.id !== request.params.id);

  response.status(204).end();
});

app.post("/api/persons", (request, response) => {
  const newId = String(Math.round(Math.random() * 10000));
  const body = request.body;

  if (!body.name || !body.number) {
    return response.status(400).json({
      error: "Missing name or number",
    });
  } else if (notes.find((n) => n.name === body.name)) {
    return response.status(409).json({
      error: "Name already exists",
    });
  }

  const newNote = {
    id: newId,
    name: body.name,
    number: body.number,
  };

  notes = notes.concat(newNote);

  response.json(newNote);
});

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
