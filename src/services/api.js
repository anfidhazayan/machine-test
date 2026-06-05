import axios from "axios";

const API = axios.create({
  baseURL: "https://erpapi.niveosys.org",
});

export default API;