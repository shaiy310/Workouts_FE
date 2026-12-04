import { axiosInstance as axios } from "./axiosInstance";
import type { CalendarEvent, Exercise, WeightEventSummary, Workout } from "../types";

export interface ApiResponse<T> {
    data: T;
    status?: number;
}

export interface PaginatedResponse<T> {
    items: T[];
    totalCount: number;
    page: number;
    size: number;
}

export interface EventQuery {
    start?: string;
    end?: string;
    exerciseName?: string;
    eventType?: "workout" | "weight";
    page?: number;
    size?: number;
}

interface WeightRecord {
    name?: string;
    exerciseName?: string;
    weight?: number;
    value?: number;
}

interface Profile {
    username: string;
    email: string;
    firstName: string;
    lastName: string;
}

function authConfig(jwt: string) {
    return {
        headers: {
            Authorization: `Bearer ${jwt}`,
        },
    };
}

export const getAllExercises = (): Promise<ApiResponse<Exercise[] | Record<string, Exercise>>> =>
    axios.get("/api/public/exercises");

export const getMyWorkouts = (
    jwt: string,
): Promise<ApiResponse<Workout[] | Record<string, Workout>>> =>
    axios.get("/api/workouts", authConfig(jwt));

export const getWeights = (
    jwt: string,
): Promise<ApiResponse<Record<string, number> | WeightRecord[]>> =>
    axios.get("/api/weights", authConfig(jwt));

export const getEvents = (
    jwt: string,
    filters: EventQuery = {},
    signal?: AbortSignal,
): Promise<ApiResponse<PaginatedResponse<CalendarEvent>>> =>
    axios.get("/api/events", {
        ...authConfig(jwt),
        params: filters,
        signal,
    });

export const getWeightEventSummary = (
    jwt: string,
    exerciseName?: string,
    signal?: AbortSignal,
): Promise<ApiResponse<Record<string, WeightEventSummary>>> =>
    axios.get("/api/events/weights/summary", {
        ...authConfig(jwt),
        params: exerciseName ? { exerciseName } : {},
        signal,
    });

export const createWorkout = (workout: Workout, jwt: string) =>
    axios.post("/api/workouts", workout, authConfig(jwt));

export const updateWorkout = (workoutId: string | number, workout: Workout, jwt: string) =>
    axios.put(`/api/workouts/${encodeURIComponent(workoutId)}`, workout, authConfig(jwt));

export const createEvent = (event: CalendarEvent, jwt: string) =>
    axios.post("/api/events", event, authConfig(jwt));

export const updateWeight = (name: string, weight: number, jwt: string) =>
    axios.post(`/api/weights/${encodeURIComponent(name)}`, { weight }, authConfig(jwt));

export const createUser = (username: string, password: string) => {
    return axios.post("/api/public/user", { username, password });
};

export const loginUser = (username: string, password: string): Promise<ApiResponse<{ jwt: string }>> => {
    return axios.post("/api/public/authenticate", { username, password });
};

export const getUserProfile = (jwt: string): Promise<ApiResponse<Profile>> => {
    return axios.get("/api/public/user/profile", authConfig(jwt));
};

export const saveUserProfile = (profileData: Profile, jwt: string): Promise<ApiResponse<Profile>> => {
    return axios.put("/api/public/user/profile", profileData, authConfig(jwt));
};


export function getResponseMessage(error: unknown): string {
    const responseData =
        typeof error === "object" &&
        error !== null &&
        "response" in error &&
        typeof error.response === "object" &&
        error.response !== null &&
        "data" in error.response
            ? error.response.data
            : undefined;
    if (typeof responseData === "string") return responseData;
    if (
        responseData &&
        typeof responseData === "object" &&
        "message" in responseData &&
        typeof responseData.message === "string"
    )
        return responseData.message;
    if (responseData) return JSON.stringify(responseData);
    if (error instanceof Error) return error.message;
    if (typeof error === "object" && error !== null && "message" in error) {
        return typeof error.message === "string" ? error.message : "Request failed.";
    }
    return "Request failed.";
}
