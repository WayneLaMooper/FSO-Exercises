import axios from "axios";

const baseURL = "http://localhost:3001/api/persons";

const getAll = () => axios.get(baseURL).then((response) => response.data);

const create = (newPerson) =>
  axios.post(baseURL, newPerson).then((response) => response.data);

const update = (updatePerson) =>
  axios
    .put(`${baseURL}/${updatePerson.id}`, updatePerson)
    .then((response) => response.data);

const remove = (id) => axios.delete(`${baseURL}/${id}`);

export default { getAll, create, update, remove };
