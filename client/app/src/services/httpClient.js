import axios from "axios"

const http = axios.create({
    baseURL:'http://localhost:8000/api/v1',
    withCredentials:true // very important for cookies it will autometically attch the cookies "without manually attaching TOKENS"
})

export default http;