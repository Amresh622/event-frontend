import axios from "axios";

const API = axios.create({
  baseURL: "https://event-backend-thnn.onrender.com/api"

});

export default API;
