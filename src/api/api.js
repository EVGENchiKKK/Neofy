import axios from "axios"
import { BASE_URL } from "../const/baseConst"

export const client = axios.create({
    baseURL:BASE_URL,
    timeout: 10000, 
    headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json'
    }
})

client.interceptors.request.use((config) => {
    const token = localStorage.getItem("authToken");
    if (token) {
        config.headers.Authorization = `Bearer ${localStorage.getItem('authToken')}`;
    }
    return config;
});

export const onSubmitRegister = async (userData) => {
    const response = await client.post('auth/register', userData);
    return response;
}

export const onSubmitLogin = async (credentials) => {
    const response = await client.post('auth/login', credentials);
    return response
}

export const getCurrentUser = async () => {
    const response = await client.get('users/me');
    return response;
};

export const updateUserProfile = async (userId, updateData) => {
    const response = await client.put(`users/${userId}`, updateData);
    return response;
};
