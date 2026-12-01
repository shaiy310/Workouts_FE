import React from "react";

import { getLocalDateKey } from "../../utils";
import { useAuth } from "../auth/AuthProvider";
import {
    createEvent as createEventRequest,
    createWorkout as createWorkoutRequest,
    getAllExercises,
    getMyWorkouts,
    getWeights,
    updateWeight as updateWeightRequest,
    updateWorkout,
    getResponseMessage,
} from "../../services/api";
import type { CalendarEvent, Exercise, NamedMap, Workout } from "../../types";

interface AppStateValue {
    exercises: NamedMap<Exercise> | undefined;
    workouts: NamedMap<Workout>;
    weights: Record<string, number>;
    createWorkout: (workout: Workout) => Promise<Workout>;
    deleteWorkout: (workoutName: string) => void;
    recordWorkout: (day: number, workout: Workout) => Promise<void>;
    recordWeightChange: (
        exerciseName: string,
        previousWeight: number | undefined,
        newWeight: number,
    ) => Promise<void>;
}

const AppStateContext = React.createContext<AppStateValue | null>(null);

function toNamedMap<T extends { name?: string }>(data: unknown): NamedMap<T> {
    if (Array.isArray(data)) {
        return data.reduce<NamedMap<T>>((items, item: unknown) => {
            if (
                typeof item === "object" &&
                item !== null &&
                "name" in item &&
                typeof item.name === "string"
            )
                items[item.name] = item as T;
            return items;
        }, {});
    }

    return data && typeof data === "object" && !Array.isArray(data)
        ? (data as NamedMap<T>)
        : {};
}

function toWeightMap(data: unknown): Record<string, number> {
    if (Array.isArray(data)) {
        return data.reduce<Record<string, number>>((items, item: unknown) => {
            if (!item || typeof item !== "object") return items;
            const name =
                ("name" in item && typeof item.name === "string" && item.name) ||
                ("exerciseName" in item &&
                    typeof item.exerciseName === "string" &&
                    item.exerciseName);
            const weight =
                "weight" in item && typeof item.weight === "number"
                    ? item.weight
                    : "value" in item && typeof item.value === "number"
                      ? item.value
                      : undefined;
            if (name && weight !== undefined) items[name] = weight;
            return items;
        }, {});
    }

    if (data && typeof data === "object" && !Array.isArray(data)) {
        return data as Record<string, number>;
    }
    return {};
}

export function AppStateProvider({ children }: { children: React.ReactNode }) {
    const { auth } = useAuth();
    const [exercises, setExercises] = React.useState<NamedMap<Exercise>>();
    const [workouts, setWorkouts] = React.useState<NamedMap<Workout>>({});
    const [weights, setWeights] = React.useState<Record<string, number>>({});
    const [error, setError] = React.useState("");

    React.useEffect(() => {
        let active = true;

        getAllExercises()
            .then((response) => {
                if (active) setExercises(toNamedMap<Exercise>(response.data));
            })
            .catch((requestError) => {
                if (active)
                    setError(`Could not load exercises: ${getResponseMessage(requestError)}`);
            });

        return () => {
            active = false;
        };
    }, []);

    React.useEffect(() => {
        let active = true;
        setError("");

        if (!auth?.jwt) {
            setWorkouts({});
            setWeights({});
            return undefined;
        }

        setWorkouts({});
        setWeights({});

        Promise.all([getMyWorkouts(auth.jwt), getWeights(auth.jwt)])
            .then(([workoutResponse, weightResponse]) => {
                if (!active) return;
                setWorkouts(toNamedMap<Workout>(workoutResponse.data));
                setWeights(toWeightMap(weightResponse.data));
            })
            .catch((requestError) => {
                if (active)
                    setError(
                        `Could not load your workout data: ${getResponseMessage(requestError)}`,
                    );
            });

        return () => {
            active = false;
        };
    }, [auth?.jwt]);

    const createWorkout = React.useCallback(
        async (workout: Workout): Promise<Workout> => {
            const workoutId = workout.id ?? workout.workoutId;
            setError("");
            try {
                if (!auth?.jwt)
                    throw new Error("Log in before saving a workout.");
                const response = workoutId
                    ? await updateWorkout(workoutId, workout, auth?.jwt)
                    : await createWorkoutRequest(workout, auth?.jwt);
                const savedWorkout =
                    response.data && typeof response.data === "object"
                        ? { ...workout, ...(response.data as Partial<Workout>) }
                        : workout;

                setWorkouts((currentWorkouts) => {
                    const updatedWorkouts = { ...currentWorkouts };
                    if (workoutId) {
                        const previousWorkout = Object.values(currentWorkouts).find(
                            (currentWorkout) =>
                                (currentWorkout.id ?? currentWorkout.workoutId) === workoutId,
                        );
                        if (previousWorkout && previousWorkout.name !== savedWorkout.name)
                            delete updatedWorkouts[previousWorkout.name];
                    }
                    updatedWorkouts[savedWorkout.name] = savedWorkout;
                    return updatedWorkouts;
                });
                return savedWorkout;
            } catch (requestError) {
                throw requestError;
            }
        },
        [auth?.jwt],
    );

    const deleteWorkout = React.useCallback((workoutName: string) => {
        setWorkouts((currentWorkouts) => {
            const updatedWorkouts = { ...currentWorkouts };
            delete updatedWorkouts[workoutName];
            return updatedWorkouts;
        });
    }, []);

    const recordWorkout = React.useCallback(
        async (day: number, workout: Workout): Promise<void> => {
            const date = getLocalDateKey();

            const event: CalendarEvent = {
                type: "workout",
                date: date,
                workoutName: workout.name || `Day ${day} workout`,
                workoutDescription: workout.description,
            };

            setError("");
            try {
                if (!auth?.jwt) throw new Error("Log in before logging a workout.");
                await createEventRequest(event, auth?.jwt);
            } catch (requestError) {
                setError(`Could not save workout event: ${getResponseMessage(requestError)}`);
                throw requestError;
            }
        },
        [auth?.jwt],
    );

    const recordWeightChange = React.useCallback(
        async (
            exerciseName: string,
            previousWeight: number | undefined,
            newWeight: number,
        ): Promise<void> => {
            if (previousWeight === newWeight) return;

            const date = getLocalDateKey();
            setError("");
            try {
                if (!auth?.jwt) throw new Error("Log in before updating weights.");
                setWeights((currentWeights) => ({ ...currentWeights, [exerciseName]: newWeight }));
                await Promise.resolve(updateWeightRequest(exerciseName, newWeight, auth?.jwt));
            } catch (requestError) {
                setError(`Could not save weight: ${getResponseMessage(requestError)}`);
                throw requestError;
            }
        },
        [auth?.jwt],
    );

    const value = React.useMemo(
        (): AppStateValue => ({
            exercises,
            workouts,
            weights,
            createWorkout,
            deleteWorkout,
            recordWorkout,
            recordWeightChange,
        }),
        [
            exercises,
            workouts,
            weights,
            createWorkout,
            deleteWorkout,
            recordWorkout,
            recordWeightChange,
        ],
    );

    return (
        <AppStateContext.Provider value={value}>
            {error && <p role="alert">{error}</p>}
            {children}
        </AppStateContext.Provider>
    );
}

export function useAppState() {
    const context = React.useContext(AppStateContext);

    if (!context) {
        throw new Error("useAppState must be used inside AppStateProvider");
    }

    return context;
}
