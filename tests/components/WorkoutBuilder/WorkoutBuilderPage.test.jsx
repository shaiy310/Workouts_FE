import React from "react";
import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import WorkoutBuilderPage from "../../../src/components/WorkoutBuilder/WorkoutBuilderPage";
import { NotificationProvider } from "../../../src/components/Shared/Notification";

describe("WorkoutBuilderPage save errors", () => {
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
