import type { Workout, WorkoutSet } from "../../types";

let nextEditorKey = 0;

type SerializedWorkoutSet = Omit<WorkoutSet, "editorKey"> & {
    exercises: Omit<WorkoutSet["exercises"][number], "editorKey">[];
};

type SerializedWorkout = Omit<Workout, "sets" | "editorKey"> & {
    sets: SerializedWorkoutSet[];
};

export function createEditorKey(): string {
    nextEditorKey += 1;
    return `editor-${nextEditorKey}`;
}

export function createWorkoutDraft(workout: Partial<Workout> = {}): Workout {
    const { sets = [], ...workoutFields } = workout;
    return {
        ...workoutFields,
        name: workout.name ?? "",
        description: workout.description ?? "",
        sets: sets.map((set) => ({
            ...set,
            editorKey: createEditorKey(),
            exercises: (set.exercises ?? []).map((exercise) => ({
                ...exercise,
                editorKey: createEditorKey(),
            })),
        })),
    };
}

export function serializeWorkoutDraft(workout: Workout): SerializedWorkout {
    const { sets, editorKey: _editorKey, ...workoutFields } = workout;
    return {
        ...workoutFields,
        sets: sets.map(({ editorKey: _editorKey, ...set }) => ({
            ...set,
            exercises: set.exercises.map(({ editorKey: _exerciseKey, ...exercise }) => exercise),
        })),
    };
}

export function calculateEstimatedDuration(sets: WorkoutSet[]): number {
    const duration =
        sets.reduce((total, set) => {
            const setDuration = (90 * set.exercises.length + set.rest) * set.num;
            return total + setDuration;
        }, 0) / 60;

    return Math.round(duration);
}

