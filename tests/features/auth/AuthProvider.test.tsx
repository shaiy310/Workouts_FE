import React from "react";
import { act, cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { getUserProfile, loginUser } from "../../../src/services/api";
import { AuthProvider, useAuth } from "../../../src/features/auth/AuthProvider";

vi.mock("../../../src/services/api", () => ({
    getUserProfile: vi.fn(),
    loginUser: vi.fn(),
}));

function AuthControls() {
    const { auth, login, logout } = useAuth();

    return (
        <div>
            <output data-testid="auth">{auth ? JSON.stringify(auth) : ""}</output>
            <button type="button" onClick={() => login("test-user", "password")}>
                Login
            </button>
            <button type="button" onClick={logout}>
                Logout
            </button>
        </div>
    );
}

function renderAuthControls() {
    return render(
        <MemoryRouter>
            <AuthProvider>
                <AuthControls />
            </AuthProvider>
        </MemoryRouter>,
    );
}

describe("AuthProvider persistence", () => {
    beforeEach(() => {
        localStorage.clear();
        vi.clearAllMocks();
    });

    afterEach(() => {
        cleanup();
        vi.restoreAllMocks();
    });

    it("restores saved credentials only after the backend validates them", async () => {
        const credentials = { username: "test-user", jwt: "saved-token" };
        localStorage.setItem("auth", JSON.stringify(credentials));
        vi.mocked(getUserProfile).mockResolvedValue({ data: {}, status: 200 });

        renderAuthControls();

        expect(screen.getByTestId("auth").textContent).toBe("");
        await waitFor(() => {
            expect(screen.getByTestId("auth").textContent).toBe(JSON.stringify(credentials));
        });
        expect(getUserProfile).toHaveBeenCalledWith(credentials.jwt);
    });

    it("clears saved credentials when the backend rejects them", async () => {
        localStorage.setItem(
            "auth",
            JSON.stringify({ username: "test-user", jwt: "expired-token" }),
        );
        vi.mocked(getUserProfile).mockRejectedValue({ response: { status: 401 } });
        vi.spyOn(console, "warn").mockImplementation(() => {});

        renderAuthControls();

        await waitFor(() => {
            expect(localStorage.getItem("auth")).toBeNull();
        });
        expect(screen.getByTestId("auth").textContent).toBe("");
    });

    it("requires an exact HTTP 200 response to restore saved credentials", async () => {
        localStorage.setItem(
            "auth",
            JSON.stringify({ username: "test-user", jwt: "saved-token" }),
        );
        vi.mocked(getUserProfile).mockResolvedValue({ data: {}, status: 204 });
        vi.spyOn(console, "warn").mockImplementation(() => {});

        renderAuthControls();

        await waitFor(() => {
            expect(localStorage.getItem("auth")).toBeNull();
        });
        expect(screen.getByTestId("auth").textContent).toBe("");
    });

    it("preserves saved credentials if the backend cannot be reached", async () => {
        const credentials = { username: "test-user", jwt: "saved-token" };
        localStorage.setItem("auth", JSON.stringify(credentials));
        vi.mocked(getUserProfile).mockRejectedValue(new Error("Network unavailable"));
        vi.spyOn(console, "error").mockImplementation(() => {});

        renderAuthControls();

        await waitFor(() => {
            expect(console.error).toHaveBeenCalledWith(
                "Could not verify saved authentication data.",
                expect.any(Error),
            );
        });
        expect(localStorage.getItem("auth")).toBe(JSON.stringify(credentials));
        expect(screen.getByTestId("auth").textContent).toBe("");
    });

    it("does not let stale validation clear credentials from a newer login", async () => {
        let rejectValidation: (reason?: unknown) => void = () => {
            throw new Error("Validation rejection was not configured.");
        };
        vi.mocked(getUserProfile).mockReturnValue(
            new Promise((resolve, reject) => {
                rejectValidation = reject;
            }),
        );
        vi.mocked(loginUser).mockResolvedValue({ data: { jwt: "new-token" } });
        localStorage.setItem(
            "auth",
            JSON.stringify({ username: "test-user", jwt: "old-token" }),
        );
        renderAuthControls();

        fireEvent.click(screen.getByRole("button", { name: "Login" }));
        await waitFor(() => {
            expect(localStorage.getItem("auth")).toBe(
                JSON.stringify({ username: "test-user", jwt: "new-token" }),
            );
        });

        await act(async () => {
            rejectValidation({ response: { status: 401 } });
        });

        expect(localStorage.getItem("auth")).toBe(
            JSON.stringify({ username: "test-user", jwt: "new-token" }),
        );
        expect(screen.getByTestId("auth").textContent).toBe(
            JSON.stringify({ username: "test-user", jwt: "new-token" }),
        );
    });

    it("stores credentials as JSON on login and removes them on logout", async () => {
        const credentials = { username: "test-user", jwt: "new-token" };
        vi.mocked(loginUser).mockResolvedValue({ data: { jwt: credentials.jwt } });
        renderAuthControls();

        fireEvent.click(screen.getByRole("button", { name: "Login" }));

        await waitFor(() => {
            expect(localStorage.getItem("auth")).toBe(JSON.stringify(credentials));
        });

        fireEvent.click(screen.getByRole("button", { name: "Logout" }));

        expect(localStorage.getItem("auth")).toBeNull();
        expect(screen.getByTestId("auth").textContent).toBe("");
    });

    it("clears malformed credentials from the previous non-JSON storage format", () => {
        localStorage.setItem("auth", "[object Object]");
        vi.spyOn(console, "warn").mockImplementation(() => {});

        renderAuthControls();

        expect(localStorage.getItem("auth")).toBeNull();
        expect(screen.getByTestId("auth").textContent).toBe("");
    });
});
