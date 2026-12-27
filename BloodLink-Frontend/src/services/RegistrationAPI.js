import axios from 'axios';
import API_BASE_URL from './apiBase';

const url = `${API_BASE_URL}/registration`;

export const getRegistrations = async () => {
    const response = await axios.get(url);
    return response.data;
};

export const getRegistrationById = async (id) => {
    const response = await axios.get(`${url}/${id}`);
    return response.data;
};

export const addRegistration = async (registrationData) => {
    const response = await axios.post(url, registrationData); 
    return response.data;
};

export const updateRegistration = async (id, registration) => {
    const response = await axios.put(`${url}/${id}`, registration);
    return response.data;
};

export const deleteRegistration = async (id) => {
    const response = await axios.delete(`${url}/${id}`);
    return response.data;
};

