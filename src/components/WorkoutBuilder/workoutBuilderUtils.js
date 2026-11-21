let nextEditorKey = 0;

export function createEditorKey() {
    nextEditorKey += 1;
    return `editor-${nextEditorKey}`;
}

export function createWorkoutDraft(workout = {}) {
    return {
        ...workout,
        name: workout.name ?? "",
        emphasis: workout.emphasis ?? "",
        sets: (workout.sets ?? []).map((set) => ({
            ...set,
            editorKey: createEditorKey(),
            exercises: (set.exercises ?? []).map((exercise) => ({
                ...exercise,
                editorKey: createEditorKey(),
            })),
        })),
    };
}

export function serializeWorkoutDraft(workout) {
    return {
        ...withoutEditorKey(workout),
        sets: workout.sets.map((set) => ({
            ...withoutEditorKey(set),
            exercises: set.exercises.map(withoutEditorKey),
        })),
    };
}

export function calculateEstimatedDuration(sets) {
    const duration =
        sets.reduce((total, set) => {
            const setDuration = (90 * set.exercises.length + set.rest) * set.num;
            return total + setDuration;
        }, 0) / 60;

    return Math.round(duration);
}

function withoutEditorKey(value) {
    return Object.fromEntries(Object.entries(value).filter(([key]) => key !== "editorKey"));
}
