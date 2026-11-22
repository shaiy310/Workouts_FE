import { axiosInstance as axios } from "./axiosInstance";

function authConfig(jwt) {
    return {
        headers: {
            Authorization: `Bearer ${jwt}`,
        },
    };
}

export const getAllExercises = () => axios.get("/api/public/exercises");

export const getMyWorkouts = (jwt) => axios.get("/api/workouts", authConfig(jwt));

export const getWeights = (jwt) => axios.get("/api/weights", authConfig(jwt));

export const getEvents = (jwt) => axios.get("/api/events", authConfig(jwt));

export const createWorkout = (workout, jwt) =>
    axios.post("/api/workouts/create", workout, authConfig(jwt));

export const updateWorkout = (workoutId, workout, jwt) =>
    axios.put(`/api/workouts/${encodeURIComponent(workoutId)}`, workout, authConfig(jwt));

export const createEvent = (event, jwt) => axios.post("/api/events", event, authConfig(jwt));

export const updateWeight = (name, weight, jwt) =>
    axios.post(`/api/weights/${encodeURIComponent(name)}`, { weight }, authConfig(jwt));

export const createUser = (username, password) => {
    return axios.post("/api/public/user/create", { username, password });
};

export const loginUser = (username, password) => {
    return axios.post("/api/public/authenticate", { username, password });
};
