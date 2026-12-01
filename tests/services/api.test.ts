import { beforeEach, describe, expect, it, vi } from "vitest";
import { axiosInstance } from "../../src/services/axiosInstance";
import { getEvents, getWeightEventSummary } from "../../src/services/api";

vi.mock("../../src/services/axiosInstance", () => ({
    axiosInstance: { get: vi.fn() },
}));

describe("getEvents", () => {
    beforeEach(() => {
        vi.clearAllMocks();
    });

    it("returns the request and forwards its filters and abort signal", async () => {
        const response = { data: [] };
        const signal = new AbortController().signal;
        vi.mocked(axiosInstance.get).mockResolvedValue(response);

        const filters = {
            start: "2026-11-01",
            end: "2026-12-01",
            exerciseName: "Bench Press",
            eventType: "weight",
            page: 0,
            size: 20,
        } as const;
        await expect(getEvents("test-jwt", filters, signal)).resolves.toBe(response);

        expect(axiosInstance.get).toHaveBeenCalledWith("/api/events", {
            headers: { Authorization: "Bearer test-jwt" },
            params: filters,
            signal,
        });
    });
});

describe("getWeightEventSummary", () => {
    beforeEach(() => {
        vi.clearAllMocks();
    });

    it("requests the compact summary without fetching event records", async () => {
        const response = { data: { Squat: { weightChangeCount: 2, latestEventAt: "2026-11-20" } } };
        const signal = new AbortController().signal;
        vi.mocked(axiosInstance.get).mockResolvedValue(response);

        await expect(getWeightEventSummary("test-jwt", undefined, signal)).resolves.toBe(response);

        expect(axiosInstance.get).toHaveBeenCalledWith("/api/events/weights/summary", {
            headers: { Authorization: "Bearer test-jwt" },
            params: {},
            signal,
        });
    });
});
