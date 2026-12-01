import React from "react";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import ObjectDirectoryList from "../../../src/components/Shared/ObjectDirectoryList";

afterEach(cleanup);

describe("ObjectDirectoryList", () => {
    const objects = [
        { id: "workout-1", name: "Upper body", description: "Chest and arms" },
        { id: "workout-2", name: "Leg day", description: "Strength" },
        { id: "workout-3", name: "Recovery", description: "Mobility and stretching" },
    ];

    it("selects objects by ID while displaying their names", () => {
        const onSelect = vi.fn();

        render(
            <ObjectDirectoryList
                objects={objects}
                selectedObjectId="workout-2"
                onSelect={onSelect}
                title="All Workouts"
                ariaLabel="Workouts"
            />,
        );

        expect(screen.getByRole("button", { name: "Leg day" })).toHaveAttribute(
            "aria-current",
            "true",
        );
        fireEvent.click(screen.getByRole("button", { name: "Upper body" }));

        expect(onSelect).toHaveBeenCalledWith("workout-1");
    });

    it("filters by name and description without regard to case", () => {
        render(
            <ObjectDirectoryList
                objects={objects}
                selectedObjectId="workout-1"
                onSelect={vi.fn()}
                title="All Workouts"
                ariaLabel="Workouts"
            />,
        );

        fireEvent.change(screen.getByRole("searchbox", { name: "Search workouts" }), {
            target: { value: "MOBILITY" },
        });

        expect(screen.getByRole("button", { name: "Recovery" })).toBeInTheDocument();
        expect(screen.queryByRole("button", { name: "Upper body" })).toBeNull();
        expect(screen.getByLabelText("1 result")).toBeInTheDocument();
    });

    it("moves selection and focus through the current list with arrow keys", () => {
        const onSelect = vi.fn();

        render(
            <ObjectDirectoryList
                objects={objects}
                selectedObjectId="workout-2"
                onSelect={onSelect}
                title="All Workouts"
                ariaLabel="Workouts"
            />,
        );

        const selectedButton = screen.getByRole("button", { name: "Leg day" });
        selectedButton.focus();
        fireEvent.keyDown(selectedButton, { key: "ArrowUp" });

        const previousButton = screen.getByRole("button", { name: "Upper body" });
        expect(onSelect).toHaveBeenCalledWith("workout-1");
        expect(document.activeElement).toBe(previousButton);

        fireEvent.keyDown(previousButton, { key: "ArrowDown" });
        expect(onSelect).toHaveBeenLastCalledWith("workout-2");
        expect(document.activeElement).toBe(selectedButton);
    });

    it("shows separate empty and no-match states", () => {
        const { rerender } = render(
            <ObjectDirectoryList
                objects={objects}
                selectedObjectId={undefined}
                onSelect={vi.fn()}
                title="All Workouts"
                ariaLabel="Workouts"
            />,
        );

        fireEvent.change(screen.getByRole("searchbox", { name: "Search workouts" }), {
            target: { value: "missing" },
        });
        expect(screen.getByText("No matching workouts found.")).toBeInTheDocument();

        rerender(
            <ObjectDirectoryList
                objects={[]}
                selectedObjectId={undefined}
                onSelect={vi.fn()}
                title="All Workouts"
                ariaLabel="Workouts"
            />,
        );
        expect(screen.getByText("No workouts available.")).toBeInTheDocument();
    });
});
