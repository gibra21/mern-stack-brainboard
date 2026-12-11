import axios from "axios";

const BASE_URL = import.meta.env.MODE === "development" ? "http://localhost:3001/api" : "/api"
const api = axios.create({
    // u dont want to put anything after the api just in case u want to hit other routes
    baseURL: 'BASE_URL',
})

export default api