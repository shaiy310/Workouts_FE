import { describe, expect, it } from "vitest";
import {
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
});
