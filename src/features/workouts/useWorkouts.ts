import React from "react";

import { tempWorkouts } from "../../tempDB";
import type { NamedMap, Workout } from "../../types";

function readStoredValue<T>(key: string, fallback: T): T {
    if (typeof window === "undefined") return fallback;

    const storedValue = window.localStorage.getItem(key);
    if (!storedValue) return fallback;

    try {
        return JSON.parse(storedValue);
    } catch (error) {
        console.error(`Could not parse saved data for "${key}".`, error);
        return fallback;
    }
}

export function useWorkouts(
    storageKey = "workout-planner-workouts",
    initialValue: NamedMap<Workout> = tempWorkouts,
) {
    const [workouts, setWorkouts] = React.useState<NamedMap<Workout>>(() =>
        readStoredValue(storageKey, initialValue),
    );

    React.useEffect(() => {
        if (typeof window !== "undefined") {
            window.localStorage.setItem(storageKey, JSON.stringify(workouts));
        }
    }, [workouts, storageKey]);

    const createWorkout = React.useCallback((workout: Workout) => {
        setWorkouts((currentWorkouts) => {
            return { ...currentWorkouts, [workout.name]: workout };
        });
    }, []);

    const deleteWorkout = React.useCallback((workoutName: string) => {
        setWorkouts((currentWorkouts) => {
            const newWorkouts = { ...currentWorkouts };
            delete newWorkouts[workoutName];
            return newWorkouts;
        });
    }, []);

    return { workouts, setWorkouts, createWorkout, deleteWorkout };
}
