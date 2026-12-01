import React from "react";
import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import {
    NotificationProvider,
    useNotification,
} from "../../src/components/Shared/Notification";

function NotificationControls() {
    const notification = useNotification();

    return (
        <div>
            <button
                type="button"
                onClick={() => notification({ message: "First notification" })}
            >
                Add first
            </button>
            <button
                type="button"
                onClick={() =>
                    notification({
                        message: "Second notification",
                        alignX: "right",
                        alignY: "bottom",
                    })
                }
            >
                Add second
            </button>
            <button
                type="button"
                onClick={() =>
                    notification({
                        message: "Clickable notification",
                        timeout: 10,
                        onClick: onNotificationClick,
                    })
                }
            >
                Add clickable
            </button>
        </div>
    );
}

const onNotificationClick = vi.fn();

function renderNotifications() {
    return render(
        <NotificationProvider>
            <NotificationControls />
        </NotificationProvider>,
    );
}

describe("NotificationProvider", () => {
    beforeEach(() => {
        vi.useFakeTimers();
        onNotificationClick.mockClear();
    });

    afterEach(() => {
        cleanup();
        vi.useRealTimers();
    });

    it("stacks multiple notifications in their configured alignment", () => {
        renderNotifications();

        fireEvent.click(screen.getByRole("button", { name: "Add first" }));
        fireEvent.click(screen.getByRole("button", { name: "Add second" }));

        expect(screen.getAllByRole("status")).toHaveLength(2);
        expect(
            document.querySelector('[data-align-x="middle"][data-align-y="top"]'),
        ).not.toBeNull();
        expect(
            document.querySelector('[data-align-x="right"][data-align-y="bottom"]'),
        ).not.toBeNull();
    });

    it("restarts the full timeout after the pointer leaves a notification", () => {
        renderNotifications();
        fireEvent.click(screen.getByRole("button", { name: "Add first" }));
        const toast = screen.getByRole("status");

        act(() => vi.advanceTimersByTime(1000));
        fireEvent.mouseEnter(toast);
        act(() => vi.advanceTimersByTime(5000));
        expect(screen.getByRole("status")).toBeInTheDocument();

        fireEvent.mouseLeave(toast);
        act(() => vi.advanceTimersByTime(1499));
        expect(screen.getByRole("status")).toBeInTheDocument();
        act(() => vi.advanceTimersByTime(1));
        expect(screen.getByRole("status")).toHaveClass(/exiting/);
        act(() => vi.advanceTimersByTime(249));
        expect(screen.getByRole("status")).toBeInTheDocument();
        act(() => vi.advanceTimersByTime(1));
        expect(screen.queryByRole("status")).toBeNull();
    });

    it("calls the optional click handler", () => {
        renderNotifications();
        fireEvent.click(screen.getByRole("button", { name: "Add clickable" }));
        fireEvent.click(screen.getByRole("button", { name: "Clickable notification" }));

        expect(onNotificationClick).toHaveBeenCalledOnce();
    });
});
