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

const AppStateContext = React.createContext(null);

function toNamedMap(data) {
    if (Array.isArray(data)) {
        return data.reduce((items, item) => {
            if (item?.name) items[item.name] = item;
            return items;
        }, {});
    }

    return data && typeof data === "object" ? data : {};
}

function toWeightMap(data) {
    if (Array.isArray(data)) {
        return data.reduce((items, item) => {
            const name = item?.name || item?.exerciseName;
            if (name) items[name] = item.weight ?? item.value;
            return items;
        }, {});
    }

    return data && typeof data === "object" ? data : {};
}

export function AppStateProvider({ children }) {
    const { auth } = useAuth();
    const [exercises, setExercises] = React.useState();
    const [workouts, setWorkouts] = React.useState({});
    const [weights, setWeights] = React.useState({});
    const [error, setError] = React.useState("");

    React.useEffect(() => {
        let active = true;

        getAllExercises()
            .then(({ data }) => {
                if (active) setExercises(toNamedMap(data));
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
                setWorkouts(toNamedMap(workoutResponse.data));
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
        async (workout) => {
            const workoutId = workout.id ?? workout.workoutId;
            setError("");
            try {
                if (!auth?.jwt) throw new Error("Log in before saving a workout.");
                const response = workoutId
                    ? await updateWorkout(workoutId, workout, auth?.jwt)
                    : await createWorkoutRequest(workout, auth?.jwt);
                const savedWorkout =
                    response.data && typeof response.data === "object"
                        ? { ...workout, ...response.data }
                        : workout;

                setWorkouts((currentWorkouts) => {
                    const updatedWorkouts = { ...currentWorkouts };
                    if (workoutId) {
                        const previousWorkout = Object.values(currentWorkouts).find(
                            (currentWorkout) =>
                                (currentWorkout.id ?? currentWorkout.workoutId) === workoutId,
                        );
                        if (previousWorkout?.name !== savedWorkout.name)
                            delete updatedWorkouts[previousWorkout?.name];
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

    const deleteWorkout = React.useCallback((workoutName) => {
        setWorkouts((currentWorkouts) => {
            const updatedWorkouts = { ...currentWorkouts };
            delete updatedWorkouts[workoutName];
            return updatedWorkouts;
        });
    }, []);

    const recordWorkout = React.useCallback(
        async (day, workout) => {
            const date = getLocalDateKey();

            const event = {
                event_type: "workout",
                event_date: date,
                workout_name: workout.name || `Day ${day} workout`,
                workout_description: workout.description,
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
        async (exerciseName, previousWeight, newWeight) => {
            if (previousWeight === newWeight) return;

            const date = getLocalDateKey();
            const event = {
                event_type: "weight",
                event_date: date,
                exercise_name: exerciseName,
                previous_weight: previousWeight,
                new_weight: newWeight,
            };

            setError("");
            try {
                if (!auth?.jwt) throw new Error("Log in before updating weights.");
                await Promise.all([
                    updateWeightRequest(exerciseName, newWeight, auth?.jwt),
                    createEventRequest(event, auth?.jwt),
                ]);
                setWeights((currentWeights) => ({ ...currentWeights, [exerciseName]: newWeight }));
            } catch (requestError) {
                setError(`Could not save weight: ${getResponseMessage(requestError)}`);
                throw requestError;
            }
        },
        [auth?.jwt],
    );

    const value = React.useMemo(
        () => ({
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
