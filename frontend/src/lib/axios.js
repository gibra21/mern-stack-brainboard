import axios from "axios";

const api = axios.create({
    // u dont want to put anything after the api just in case u want to hit other routes
    baseURL: 'http://localhost:3001/api'
})

export default api