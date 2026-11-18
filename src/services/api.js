import { axiosInstance as axios } from "./axiosInstance";

const GET_ALL_EXERCISES = () => "/exercise";

export const getAllExercises = () => {
    return axios.get(GET_ALL_EXERCISES());
};

export const createUser = (username, password) => {
    const body = {
        username: username,
        password: password,
    };
    return axios.post("/api/public/user/create", body);
};

export const loginUser = (username, password) => {
    const body = {
        username: username,
        password: password,
    };
    return axios.post("/api/public/authenticate", body);
};
