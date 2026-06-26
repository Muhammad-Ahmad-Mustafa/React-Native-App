import axios from 'axios'

// Change this IP only once
const API = axios.create({
    baseURL: 'http://192.168.0.120:4000',
})

// const API = axios.create({
//     baseURL: 'http://192.168.10.4:4000',
// })

export default API