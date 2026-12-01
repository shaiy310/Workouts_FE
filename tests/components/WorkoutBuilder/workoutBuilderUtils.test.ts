import { describe, expect, it } from "vitest";
import {
    createWorkoutCopy,
    createWorkoutDraft,
    serializeWorkoutDraft,
} from "../../../src/components/WorkoutBuilder/workoutBuilderUtils";
import type { Workout } from "../../../src/types";

describe("workout draft helpers", () => {
    it("creates an isolated draft with stable editor keys", () => {
        const workout: Partial<Workout> = {
            name: "Upper body",
            sets: [{ num: 3, rest: 60, exercises: [{ name: "Bench press", reps: 10 }] }],
        };

        const draft = createWorkoutDraft(workout);

        expect(draft.sets[0].editorKey).toBeTruthy();
        expect(draft.sets[0].exercises[0].editorKey).toBeTruthy();
        expect(draft.sets[0].editorKey).not.toBe(draft.sets[0].exercises[0].editorKey);
        expect(workout.sets?.[0].editorKey).toBeUndefined();
        expect(draft.sets[0]).not.toBe(workout.sets?.[0]);
    });

    it("omits editor-only keys from the saved workout shape", () => {
        const draft = createWorkoutDraft({
            name: "Upper body",
            editorKey: "workout-editor-key",
            sets: [
                {
                    num: 3,
                    rest: 60,
                    exercises: [{ name: "Bench press", reps: 10 }],
                },
            ],
        });

        expect(serializeWorkoutDraft(draft)).toEqual({
            name: "Upper body",
            description: "",
            sets: [
                {
                    num: 3,
                    rest: 60,
                    exercises: [{ name: "Bench press", reps: 10 }],
                },
            ],
        });
    });

    it("creates an ID-less copy with a unique name and independent editor keys", () => {
        const original = createWorkoutDraft({
            id: "workout-1",
            name: "Upper body",
            description: "Strength",
            sets: [{ num: 3, rest: 60, exercises: [{ name: "Bench press", reps: 10 }] }],
        });
        const existingWorkouts: Workout[] = [
            { id: "workout-1", name: "Upper body", sets: [] },
            { id: "workout-2", name: "Upper body_copy", sets: [] },
        ];

        const copy = createWorkoutCopy(original, existingWorkouts);

        expect(copy.name).toBe("Upper body_copy 2");
        expect(copy.id).toBeUndefined();
        expect(copy.workoutId).toBeUndefined();
        expect(copy.description).toBe(original.description);
        expect(copy.sets[0].editorKey).not.toBe(original.sets[0].editorKey);
        expect(copy.sets[0].exercises[0].editorKey).not.toBe(
            original.sets[0].exercises[0].editorKey,
        );
        expect(original.name).toBe("Upper body");
    });
});
