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

function getComparableWorkout(workout: Workout) {
    return {
        name: workout.name,
        description: workout.description,
        duration: workout.duration,
        notes: workout.notes,
        sets: workout.sets.map((set) => ({
            num: set.num,
            setNumber: set.setNumber,
            rest: set.rest,
            exercises: set.exercises.map((exercise) => ({
                name: exercise.name,
                reps: exercise.reps,
            })),
        })),
    };
}

export function haveWorkoutDraftChanges(workout: Workout, baseline: Workout): boolean {
    return JSON.stringify(getComparableWorkout(workout)) !==
        JSON.stringify(getComparableWorkout(baseline));
}

export function isWorkoutFieldModified(
    workout: Workout,
    baseline: Workout,
    field: "name" | "description",
): boolean {
    return workout[field] !== baseline[field];
}

export function isSetFieldModified(
    set: WorkoutSet,
    baselineSet: WorkoutSet | undefined,
    field: "num" | "rest",
): boolean {
    if (!baselineSet) return true;
    return (field === "num" ? (set.setNumber ?? set.num) : set.rest) !==
        (field === "num"
            ? (baselineSet.setNumber ?? baselineSet.num)
            : baselineSet.rest);
}

export function findBaselineSet(
    baseline: Workout,
    set: WorkoutSet,
): WorkoutSet | undefined {
    return baseline.sets.find((baselineSet) => baselineSet.editorKey === set.editorKey);
}

export function isExerciseFieldModified(
    exercise: WorkoutSet["exercises"][number],
    baselineSet: WorkoutSet | undefined,
    field: "name" | "reps",
): boolean {
    if (!baselineSet) return true;
    const baselineExercise = baselineSet.exercises.find(
        (candidate) => candidate.editorKey === exercise.editorKey,
    );
    if (!baselineExercise) return true;
    return exercise[field] !== baselineExercise[field];
}

export function hasRemovedExercises(set: WorkoutSet, baselineSet: WorkoutSet | undefined): boolean {
    if (!baselineSet) return false;
    const currentKeys = new Set(set.exercises.map((exercise) => exercise.editorKey));
    return baselineSet.exercises.some((exercise) => !currentKeys.has(exercise.editorKey));
}

export function hasRemovedSets(workout: Workout, baseline: Workout): boolean {
    const currentKeys = new Set(workout.sets.map((set) => set.editorKey));
    return baseline.sets.some((set) => !currentKeys.has(set.editorKey));
}

export function calculateEstimatedDuration(sets: WorkoutSet[]): number {
    const duration =
        sets.reduce((total, set) => {
            const setDuration = (90 * set.exercises.length + set.rest) * set.num;
            return total + setDuration;
        }, 0) / 60;

    return Math.round(duration);
}

