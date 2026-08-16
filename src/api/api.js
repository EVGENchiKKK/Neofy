import axios from "axios"
import { getToken } from "./get-token"
import { BASE_URL, BASE_URL_SPOT } from "../const/baseConst"

export const Spotify = () => {
    return {
        ClientId:  "095d82f3539345b0b4831e4403ee13e8",
        ClientSecret: "a9025000417a4a258c47618123494497"
    }
}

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

export const getCategories = async ()=>{
    const data = await client.get(`${BASE_URL_SPOT}browse/categories`,{
    headers:{
        'Authorization':localStorage.getItem('token')
    }, 
    params: {
        locale: 'ru_RU',
        limit: 4,
    },})

    if(data.status !==200){
        getToken()
    }
    return data
}