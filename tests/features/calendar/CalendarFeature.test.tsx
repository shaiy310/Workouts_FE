import React from "react";
import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { getLocalDateKey } from "../../../src/utils";
import { getEvents } from "../../../src/services/api";
import { CalendarFeature } from "../../../src/features/calendar/CalendarFeature";

vi.mock("../../../src/features/auth/AuthProvider", () => ({
    useAuth: () => ({ auth: { jwt: "test-jwt" } }),
}));

vi.mock("../../../src/services/api", async (importOriginal) => {
    const actual = await importOriginal<typeof import("../../../src/services/api")>();
    return { ...actual, getEvents: vi.fn() };
});

describe("CalendarFeature", () => {
    beforeEach(() => {
        vi.clearAllMocks();
        vi.mocked(getEvents).mockResolvedValue({
            data: { items: [], totalCount: 0, page: 0, size: 50 },
        });
    });

    afterEach(() => {
        cleanup();
        vi.restoreAllMocks();
    });

    it("loads the visible month and cancels its request when navigating", async () => {
        render(<CalendarFeature />);
        await waitFor(() => expect(getEvents).toHaveBeenCalledTimes(1));

        const now = new Date();
        const monthStart = new Date(now.getFullYear(), now.getMonth(), 1);
        const nextMonthStart = new Date(now.getFullYear(), now.getMonth() + 1, 1);
        expect(getEvents).toHaveBeenLastCalledWith(
            "test-jwt",
            {
                start: getLocalDateKey(monthStart),
                end: getLocalDateKey(nextMonthStart),
                page: 0,
                size: 50,
            },
            expect.any(AbortSignal),
        );

        const previousRequestSignal = vi.mocked(getEvents).mock.calls[0][2];
        if (!previousRequestSignal) throw new Error("Expected the request abort signal.");
        fireEvent.click(screen.getByRole("button", { name: "Previous month" }));

        await waitFor(() => expect(getEvents).toHaveBeenCalledTimes(2));
        expect(previousRequestSignal.aborted).toBe(true);
    });

    it("loads every page of events for the visible month", async () => {
        vi.mocked(getEvents)
            .mockResolvedValueOnce({
                data: {
                    items: Array.from({ length: 50 }, (_, index) => ({
                        id: `event-${index}`,
                        date: "2026-11-05",
                        type: "workout",
                        workoutName: "Upper body",
                    })),
                    totalCount: 51,
                    page: 0,
                    size: 50,
                },
            })
            .mockResolvedValueOnce({
                data: {
                    items: [{
                        id: "event-last",
                        date: "2026-11-06",
                        type: "workout",
                        workoutName: "Upper body",
                    }],
                    totalCount: 51,
                    page: 1,
                    size: 50,
                },
            });

        render(<CalendarFeature />);

        await waitFor(() => expect(getEvents).toHaveBeenCalledTimes(2));
        expect(getEvents).toHaveBeenLastCalledWith(
            "test-jwt",
            expect.objectContaining({ page: 1, size: 50 }),
            expect.any(AbortSignal),
        );
    });

    it("shows a readable message when the events request is forbidden", async () => {
        vi.mocked(getEvents).mockRejectedValue({
            response: { data: { message: "Access denied" } },
        });

        render(<CalendarFeature />);

        expect(await screen.findByRole("alert")).toHaveTextContent(
            "Could not load events: Access denied",
        );
    });
});
