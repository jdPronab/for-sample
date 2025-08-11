import axios from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Platform } from 'react-native';

const BASE_URL = 'https://asdf.com/api';

// const BASE_URL = 'http://localhost:8000/api';

const gameAxios = axios.create({
    baseURL: BASE_URL,
    timeout:7000,
    headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json',
        // 'X-CSRFToken': "csrftoken",
        // 'xsrfCookieName': 'XSRF-TOKEN',
        // 'xsrfHeaderName': 'csrftoken'
    }
});

gameAxios.interceptors.request.use(
    async (config) => {
        let token = await AsyncStorage.getItem('token');
        config.headers.authorization = `Token ${token}`
        return config;
    },
    error => Promise.reject(error)
);

export default gameAxios
