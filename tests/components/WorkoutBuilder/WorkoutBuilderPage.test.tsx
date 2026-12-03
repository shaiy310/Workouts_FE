import React from "react";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import WorkoutBuilderPage from "../../../src/components/WorkoutBuilder/WorkoutBuilderPage";
import { NotificationProvider } from "../../../src/components/Shared/Notification";
import type { Workout } from "../../../src/types";

vi.mock("@/features/app/AppStateProvider", () => ({
    useAppState: () => ({ weights: {} }),
}));

afterEach(cleanup);

describe("WorkoutBuilderPage save errors", () => {
    it("starts read-only, selects by ID, and enters edit mode without the directory", () => {
        render(
            <NotificationProvider>
                <WorkoutBuilderPage
                    workouts={{
                        "Upper body": {
                            id: "workout-1",
                            name: "Upper body",
                            description: "Chest and arms",
                            sets: [],
                        },
                        "Leg day": {
                            id: "workout-2",
                            name: "Leg day",
                            description: "Strength",
                            sets: [],
                        },
                    }}
                    exercises={{}}
                    createWorkout={vi.fn()}
                    deleteWorkout={vi.fn()}
                />
            </NotificationProvider>,
        );

        fireEvent.click(screen.getByRole("button", { name: "Leg day" }));

        expect(screen.queryByLabelText("Workout name")).toBeNull();
        fireEvent.click(screen.getByRole("button", { name: "Edit" }));
        expect(screen.getByLabelText("Workout name")).toHaveValue("Leg day");
        expect(screen.getByRole("button", { name: "Save" })).toBeDisabled();
        expect(screen.queryByRole("complementary", { name: "Workouts" })).toBeNull();
        fireEvent.change(screen.getByLabelText("Workout description"), {
            target: { value: "Changed" },
        });
        expect(screen.getByRole("button", { name: "Save" })).toBeEnabled();
        fireEvent.change(screen.getByRole("textbox", { name: /Workout description/ }), {
            target: { value: "Strength" },
        });
        expect(screen.getByRole("button", { name: "Save" })).toBeDisabled();
        fireEvent.click(screen.getByRole("button", { name: "Exit edit mode" }));
        expect(screen.queryByRole("alertdialog")).toBeNull();
        expect(screen.queryByLabelText("Workout name")).toBeNull();
        expect(screen.getByRole("complementary", { name: "Workouts" })).toBeTruthy();
    });

    it("renders workout sets read-only without weight controls or rest timers", () => {
        render(
            <NotificationProvider>
                <WorkoutBuilderPage
                    workouts={{
                        "Upper body": {
                            id: "workout-1",
                            name: "Upper body",
                            sets: [
                                {
                                    num: 3,
                                    rest: 60,
                                    exercises: [{ name: "Bench press", reps: 10 }],
                                },
                            ],
                        },
                    }}
                    exercises={{
                        "Bench press": {
                            name: "Bench press",
                            equipment: "BARBELL",
                            weight: 50,
                        },
                    }}
                    createWorkout={vi.fn()}
                    deleteWorkout={vi.fn()}
                />
            </NotificationProvider>,
        );

        expect(screen.getByText("50 Kg")).toBeTruthy();
        expect(screen.getByText("60 seconds rest")).toBeTruthy();
        expect(screen.getByText("3 sets")).toBeTruthy();
        expect(screen.queryByRole("button", { name: "−" })).toBeNull();
        expect(screen.queryByRole("button", { name: "+" })).toBeNull();
    });

    it("shows a failed save as a notification instead of adding inline content", async () => {
        render(
            <NotificationProvider>
                <WorkoutBuilderPage
                    workouts={{}}
                    exercises={{}}
                    createWorkout={vi.fn().mockRejectedValue(new Error("Please sign in first."))}
                    deleteWorkout={vi.fn()}
                />
            </NotificationProvider>,
        );

        fireEvent.click(screen.getByRole("button", { name: "New" }));
        expect(screen.getByRole("button", { name: "Save" })).toBeDisabled();
        fireEvent.change(screen.getByLabelText("Workout name"), {
            target: { value: "New workout" },
        });
        fireEvent.click(screen.getByRole("button", { name: "Save" }));

        expect(await screen.findByRole("status")).toHaveTextContent("Please sign in first.");
        expect(screen.queryByRole("alert")).toBeNull();
        expect(screen.getByRole("button", { name: "Save" })).toBeEnabled();
    });

    it("notifies after saving and stays in edit mode", async () => {
        const workout = {
            id: "workout-1",
            name: "Upper body",
            description: "Strength",
            sets: [],
        };
        const createWorkout = vi.fn().mockResolvedValue(workout);
        render(
            <NotificationProvider>
                <WorkoutBuilderPage
                    workouts={{ [workout.name]: workout }}
                    exercises={{}}
                    createWorkout={createWorkout}
                    deleteWorkout={vi.fn()}
                />
            </NotificationProvider>,
        );

        fireEvent.click(screen.getByRole("button", { name: "Edit" }));
        fireEvent.change(screen.getByLabelText("Workout description"), {
            target: { value: "Updated strength workout" },
        });
        fireEvent.click(screen.getByRole("button", { name: "Save" }));

        expect(await screen.findByRole("status")).toHaveTextContent("Workout saved.");
        expect(screen.getByLabelText("Workout name")).toHaveValue("Upper body");
        expect(screen.queryByRole("complementary", { name: "Workouts" })).toBeNull();
    });

    it("copies a workout as a new backend payload without changing the original", async () => {
        const original = {
            id: "workout-1",
            name: "Upper body",
            description: "Strength",
            sets: [{ num: 3, rest: 60, exercises: [{ name: "Bench press", reps: 10 }] }],
        };
        const createWorkout = vi.fn().mockImplementation(async (copy) => ({
            ...copy,
            id: "workout-copy",
        }));
        render(
            <NotificationProvider>
                <WorkoutBuilderPage
                    workouts={{ [original.name]: original }}
                    exercises={{}}
                    createWorkout={createWorkout}
                    deleteWorkout={vi.fn()}
                />
            </NotificationProvider>,
        );

        fireEvent.click(screen.getByRole("button", { name: "Copy" }));
        expect(
            screen.getByRole("textbox", { name: /Workout name/ }),
        ).toHaveValue("Upper body_copy");
        expect(screen.getByRole("button", { name: "Save" })).toBeEnabled();
        expect(createWorkout).not.toHaveBeenCalled();
        fireEvent.click(screen.getByRole("button", { name: "Save" }));

        expect(await screen.findByRole("status")).toHaveTextContent("Workout saved.");
        expect(createWorkout).toHaveBeenCalledWith(
            expect.objectContaining({ name: "Upper body_copy" }),
        );
        expect(createWorkout.mock.calls[0][0]).not.toHaveProperty("id");
        expect(original.name).toBe("Upper body");
        expect(screen.getByLabelText("Workout name")).toHaveValue("Upper body_copy");
    });

    it("confirms deletion before removing a workout", () => {
        const deleteWorkout = vi.fn();
        render(
            <NotificationProvider>
                <WorkoutBuilderPage
                    workouts={{
                        "Upper body": { id: "workout-1", name: "Upper body", sets: [] },
                    }}
                    exercises={{}}
                    createWorkout={vi.fn()}
                    deleteWorkout={deleteWorkout}
                />
            </NotificationProvider>,
        );

        fireEvent.click(screen.getByRole("button", { name: "Delete" }));
        expect(screen.getByRole("alertdialog")).toHaveTextContent(
            "Are you sure you want to delete “Upper body”?",
        );
        expect(deleteWorkout).not.toHaveBeenCalled();

        fireEvent.click(screen.getByRole("button", { name: "Cancel" }));
        expect(deleteWorkout).not.toHaveBeenCalled();

        fireEvent.click(screen.getByRole("button", { name: "Delete" }));
        fireEvent.click(screen.getByRole("button", { name: "Delete workout" }));
        expect(deleteWorkout).toHaveBeenCalledWith("Upper body");
    });

    it("asks before discarding changes and keeps the workout when cancel is chosen", () => {
        render(
            <NotificationProvider>
                <WorkoutBuilderPage
                    workouts={{
                        "Upper body": {
                            id: "workout-1",
                            name: "Upper body",
                            description: "Strength",
                            sets: [],
                        },
                    }}
                    exercises={{}}
                    createWorkout={vi.fn()}
                    deleteWorkout={vi.fn()}
                />
            </NotificationProvider>,
        );

        fireEvent.click(screen.getByRole("button", { name: "Edit" }));
        fireEvent.change(screen.getByLabelText("Workout description"), {
            target: { value: "Updated" },
        });
        expect(screen.getByRole("button", { name: "Save" })).toBeEnabled();
        fireEvent.click(screen.getByRole("button", { name: "Exit edit mode" }));

        expect(screen.getByRole("alertdialog")).toHaveTextContent("Discard unsaved changes?");
        fireEvent.click(screen.getByRole("button", { name: "Cancel" }));
        expect(
            screen.getByRole("textbox", { name: /Modified.*Workout description/ }),
        ).toHaveValue("Updated");

        fireEvent.click(screen.getByRole("button", { name: "Exit edit mode" }));
        fireEvent.click(screen.getByRole("button", { name: "Discard changes" }));
        expect(screen.queryByLabelText(/Workout description/)).toBeNull();
    });

    it("marks modified fields and the parent set after removing an exercise", () => {
        render(
            <NotificationProvider>
                <WorkoutBuilderPage
                    workouts={{
                        "Upper body": {
                            id: "workout-1",
                            name: "Upper body",
                            sets: [
                                {
                                    num: 3,
                                    rest: 60,
                                    exercises: [{ name: "Bench press", reps: 10 }],
                                },
                            ],
                        },
                    }}
                    exercises={{
                        "Goblet squat": {
                            name: "Goblet squat",
                            equipment: "DUMBBELL",
                        },
                    }}
                    createWorkout={vi.fn()}
                    deleteWorkout={vi.fn()}
                />
            </NotificationProvider>,
        );

        fireEvent.click(screen.getByRole("button", { name: "Edit" }));
        fireEvent.click(screen.getByRole("button", { name: "Remove Bench press" }));

        expect(screen.getByRole("region", { name: "Set 1, modified" })).toBeTruthy();

        fireEvent.click(screen.getByRole("button", { name: "Add exercise" }));
        fireEvent.click(screen.getByRole("button", { name: "Add Goblet squat" }));
        expect(screen.getByRole("textbox", { name: /Modified.*Reps/ })).toHaveValue("12");
    });

    it("marks the sets container when a set is removed", () => {
        render(
            <NotificationProvider>
                <WorkoutBuilderPage
                    workouts={{
                        "Upper body": {
                            id: "workout-1",
                            name: "Upper body",
                            sets: [
                                { num: 3, rest: 60, exercises: [] },
                                { num: 4, rest: 90, exercises: [] },
                            ],
                        },
                    }}
                    exercises={{}}
                    createWorkout={vi.fn()}
                    deleteWorkout={vi.fn()}
                />
            </NotificationProvider>,
        );

        fireEvent.click(screen.getByRole("button", { name: "Edit" }));
        fireEvent.click(screen.getAllByRole("button", { name: "Remove" })[0]);

        expect(screen.getByRole("region", { name: "Sets, modified" })).toBeTruthy();
        fireEvent.click(screen.getByRole("button", { name: "Add Set" }));
        expect(
            screen.getByRole("textbox", { name: /Modified.*Set Repeats/ }),
        ).toHaveValue("3");
    });

    it("disables editing during save, then resets the baseline on success", async () => {
        let resolveSave: (() => void) | undefined;
        const createWorkout = vi.fn(
            (workout: Workout) =>
                new Promise<Workout>((resolve) => {
                    resolveSave = () => resolve(workout);
                }),
        );
        render(
            <NotificationProvider>
                <WorkoutBuilderPage
                    workouts={{
                        "Upper body": { id: "workout-1", name: "Upper body", sets: [] },
                    }}
                    exercises={{}}
                    createWorkout={createWorkout}
                    deleteWorkout={vi.fn()}
                />
            </NotificationProvider>,
        );

        fireEvent.click(screen.getByRole("button", { name: "Edit" }));
        fireEvent.change(screen.getByLabelText("Workout description"), {
            target: { value: "Changed" },
        });
        fireEvent.click(screen.getByRole("button", { name: "Save" }));

        expect(screen.getByRole("button", { name: "Saving…" })).toBeDisabled();
        expect(
            screen.getByRole("textbox", { name: /Modified.*Workout description/ }),
        ).toBeDisabled();
        resolveSave?.();

        expect(await screen.findByRole("status")).toHaveTextContent("Workout saved.");
        expect(screen.getByRole("button", { name: "Save" })).toBeDisabled();
        expect(screen.getByLabelText("Workout description")).toHaveValue("Changed");
    });
});
