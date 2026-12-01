import axios from "axios";

const baseURL = import.meta.env.VITE_API_URL || "https://workouts-be-mc8l.onrender.com";

export const axiosConfig = {
    baseURL: baseURL.replace(/\/+$/, ""),
    timeout: 60000,
};

export const axiosInstance = axios.create(axiosConfig);
