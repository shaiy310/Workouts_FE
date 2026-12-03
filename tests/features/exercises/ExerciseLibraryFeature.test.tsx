import React from "react";
import { cleanup, fireEvent, render, screen, waitFor, within } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { getEvents, getWeightEventSummary } from "../../../src/services/api";
import { ExerciseLibraryFeature } from "../../../src/features/exercises/ExerciseLibraryFeature";
import type { WeightHistoryPage } from "../../../src/types";

vi.mock("../../../src/features/app/AppStateProvider", () => ({
    useAppState: () => ({
        exercises: { Squat: { id: "exercise-squat", equipment: "Barbell" } },
        weights: { Squat: 100 },
    }),
}));

vi.mock("../../../src/features/auth/AuthProvider", () => ({
    useAuth: () => ({ auth: { jwt: "test-jwt" } }),
}));

vi.mock("../../../src/services/api", async (importOriginal) => {
    const actual = await importOriginal<typeof import("../../../src/services/api")>();
    return {
        ...actual,
        getEvents: vi.fn(),
        getWeightEventSummary: vi.fn(),
    };
});

const firstPage: WeightHistoryPage = {
    items: [{
        id: "event-1",
        date: "2026-11-20",
        type: "weight",
        exerciseName: "Squat",
        prevWeight: 80,
        newWeight: 90,
    }],
    totalCount: 21,
    page: 0,
    size: 20,
};

const secondPage: WeightHistoryPage = {
    items: [{
        id: "event-2",
        date: "2026-11-18",
        type: "weight",
        exerciseName: "Squat",
        prevWeight: 70,
        newWeight: 80,
    }],
    totalCount: 21,
    page: 1,
    size: 20,
};

describe("ExerciseLibraryFeature", () => {
    beforeEach(() => {
        vi.clearAllMocks();
        vi.mocked(getWeightEventSummary).mockResolvedValue({
            data: { Squat: { weightChangeCount: 21, latestEventAt: "2026-11-20" } },
        });
        vi.mocked(getEvents)
            .mockResolvedValueOnce({ data: firstPage })
            .mockResolvedValueOnce({ data: secondPage });
    });

    afterEach(() => {
        cleanup();
        vi.restoreAllMocks();
    });

    it("loads the compact summary first and fetches paged history only when opened", async () => {
        render(<ExerciseLibraryFeature />);

        await waitFor(() => expect(getWeightEventSummary).toHaveBeenCalledTimes(1));
        expect(getEvents).not.toHaveBeenCalled();

        fireEvent.click(await screen.findByRole("button", { name: "View weight changes (21)" }));

        expect(await screen.findByText("90 kg")).toBeTruthy();
        expect(getEvents).toHaveBeenCalledWith(
            "test-jwt",
            { exerciseName: "Squat", eventType: "weight", page: 0, size: 20 },
            expect.any(AbortSignal),
        );

        fireEvent.click(screen.getByRole("button", { name: "Load older changes" }));

        await waitFor(() => expect(getEvents).toHaveBeenCalledTimes(2));
        expect(getEvents).toHaveBeenLastCalledWith(
            "test-jwt",
            { exerciseName: "Squat", eventType: "weight", page: 1, size: 20 },
            expect.any(AbortSignal),
        );
        const historyItems = within(screen.getByRole("dialog")).getAllByRole("listitem");
        expect(historyItems).toHaveLength(2);
        expect(historyItems[1]).toHaveTextContent("70 kg");
        expect(historyItems[1]).toHaveTextContent("80 kg");
    });
});
