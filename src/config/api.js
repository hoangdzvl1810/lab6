import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:9999",
});

export const getAccounts = () => API.get("/accounts");
export const getSubjects = () => API.get("/subjects");
export const getQuestions = () => API.get("/questions");
export const deleteQuestion = (id) => API.delete(`/questions/${id}`);

export default API;