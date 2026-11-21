import React from "react";
import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { loginUser } from "../../../src/services/api";
import { AuthProvider, useAuth } from "../../../src/features/auth/AuthProvider";

vi.mock("../../../src/services/api", () => ({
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

    it("restores saved credentials when the provider mounts", () => {
        const credentials = { username: "test-user", jwt: "saved-token" };
        localStorage.setItem("auth", JSON.stringify(credentials));

        renderAuthControls();

        expect(screen.getByTestId("auth").textContent).toBe(JSON.stringify(credentials));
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
