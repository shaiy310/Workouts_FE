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

export function createWorkoutCopy(workout: Workout, existingWorkouts: Workout[]): Workout {
    const existingNames = new Set(
        existingWorkouts.map((existingWorkout) => existingWorkout.name.toLocaleLowerCase()),
    );
    existingNames.add(workout.name.toLocaleLowerCase());

    const baseName = `${workout.name}_copy`;
    let copyName = baseName;
    let suffix = 2;
    while (existingNames.has(copyName.toLocaleLowerCase())) {
        copyName = `${baseName} ${suffix}`;
        suffix += 1;
    }

    const { id: _id, workoutId: _workoutId, editorKey: _editorKey, ...workoutFields } = workout;
    return createWorkoutDraft({ ...workoutFields, name: copyName });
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

