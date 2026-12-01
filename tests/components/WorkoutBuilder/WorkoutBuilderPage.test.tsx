import React from "react";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import WorkoutBuilderPage from "../../../src/components/WorkoutBuilder/WorkoutBuilderPage";
import { NotificationProvider } from "../../../src/components/Shared/Notification";

afterEach(cleanup);

describe("WorkoutBuilderPage save errors", () => {
    it("selects a workout using its ID", () => {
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

        expect(screen.getByLabelText("Workout name")).toHaveValue("Leg day");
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

        fireEvent.click(screen.getByRole("button", { name: "Save" }));

        expect(await screen.findByRole("status")).toHaveTextContent("Please sign in first.");
        expect(screen.queryByRole("alert")).toBeNull();
    });
});
