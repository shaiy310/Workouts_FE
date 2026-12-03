import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import WorkoutExerciseList from "../../../src/components/WorkoutBuilder/WorkoutExerciseList";
import type { Exercise, ExercisePrescription, NamedMap } from "../../../src/types";

afterEach(cleanup);

const exerciseData: NamedMap<Exercise> = {
    "Bench press": {
        id: "exercise-1",
        name: "Bench press",
        equipment: "BARBELL",
        muscle_group: "Chest",
        imagePath: "/Imgs/Barbell Lying Flat Bench Press.gif",
    },
    "Goblet squat": {
        id: "exercise-2",
        name: "Goblet squat",
        equipment: "DUMBBELL",
        muscle_group: "Quadriceps",
    },
};

function renderExerciseList(
    selectedExercises: ExercisePrescription[] = [],
    exercises: NamedMap<Exercise> = exerciseData,
) {
    let currentExercises = selectedExercises;
    const onChange = (nextExercises: ExercisePrescription[]) => {
        currentExercises = nextExercises;
        rerender(
            <WorkoutExerciseList
                exercises={exercises}
                isSaving={false}
                selectedExercises={currentExercises}
                onChange={onChange}
            />,
        );
    };
    const { rerender } = render(
        <WorkoutExerciseList
            exercises={exercises}
            isSaving={false}
            selectedExercises={currentExercises}
            onChange={onChange}
        />,
    );
    return { getCurrentExercises: () => currentExercises };
}

describe("WorkoutExerciseList exercise picker", () => {
    it("searches and adds an exercise to the draft with default reps", () => {
        const { getCurrentExercises } = renderExerciseList();

        fireEvent.click(screen.getByRole("button", { name: "Add exercise" }));
        fireEvent.change(screen.getByRole("searchbox", { name: "Search exercises" }), {
            target: { value: "goblet" },
        });
        fireEvent.click(screen.getByRole("button", { name: "Add Goblet squat" }));

        expect(getCurrentExercises()).toEqual([
            expect.objectContaining({ name: "Goblet squat", reps: 12 }),
        ]);
        expect(screen.queryByRole("dialog")).toBeNull();
    });

    it("filters exercises by muscle group and equipment", () => {
        renderExerciseList();

        fireEvent.click(screen.getByRole("button", { name: "Add exercise" }));
        fireEvent.change(screen.getByLabelText("Muscle group"), {
            target: { value: "Quadriceps" },
        });
        fireEvent.change(screen.getByLabelText("Equipment"), {
            target: { value: "DUMBBELL" },
        });

        expect(screen.getByRole("button", { name: "Add Goblet squat" })).toBeTruthy();
        expect(screen.queryByRole("button", { name: "Add Bench press" })).toBeNull();
    });

    it("replaces an exercise while preserving its reps and editor key", () => {
        const selectedExercise = {
            editorKey: "exercise-draft-1",
            name: "Bench press",
            reps: 8,
        };
        const { getCurrentExercises } = renderExerciseList([selectedExercise]);

        fireEvent.click(screen.getByRole("button", { name: "Change Bench press" }));
        fireEvent.click(screen.getByRole("button", { name: "Select Goblet squat" }));

        expect(getCurrentExercises()).toEqual([
            { ...selectedExercise, name: "Goblet squat" },
        ]);
    });

    it("shows a clear empty state when no exercises are available", () => {
        renderExerciseList([], {});

        fireEvent.click(screen.getByRole("button", { name: "Add exercise" }));

        expect(screen.getByText("No exercises are available.")).toBeTruthy();
    });
});
