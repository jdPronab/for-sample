import axios from 'axios';

const BASE_URL = 'https://asdf.com/api';

// const BASE_URL = 'http://localhost:8000/api';

const verifyInstance = axios.create({
    baseURL: BASE_URL,
    timeout:7000,
    headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json',
    }
});

export default verifyInstance
