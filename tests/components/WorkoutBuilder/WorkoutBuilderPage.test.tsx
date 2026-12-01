import React from "react";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import WorkoutBuilderPage from "../../../src/components/WorkoutBuilder/WorkoutBuilderPage";
import { NotificationProvider } from "../../../src/components/Shared/Notification";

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
        expect(screen.queryByRole("complementary", { name: "Workouts" })).toBeNull();
        fireEvent.click(screen.getByRole("button", { name: "Exit edit mode" }));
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
        fireEvent.click(screen.getByRole("button", { name: "Save" }));

        expect(await screen.findByRole("status")).toHaveTextContent("Please sign in first.");
        expect(screen.queryByRole("alert")).toBeNull();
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
        expect(screen.getByLabelText("Workout name")).toHaveValue("Upper body_copy");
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
});
