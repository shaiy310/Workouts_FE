import React from "react";
import { createUser, getUserProfile, loginUser } from "../../services/api";
import { useNavigate } from "react-router-dom";
import type { Auth } from "../../types";

interface AuthContextValue {
    auth: Auth | null;
    register: (username: string, password: string) => Promise<void>;
    login: (username: string, password: string) => Promise<void>;
    logout: () => void;
}

const AuthContext = React.createContext<AuthContextValue | null>(null);
const AUTH_STORAGE_KEY = "auth";

async function getStoredAuth(isCurrent: () => boolean = () => true): Promise<Auth | null> {
    const storedAuth = localStorage.getItem(AUTH_STORAGE_KEY);
    if (!storedAuth) return null;

    let auth: unknown;
    try {
        auth = JSON.parse(storedAuth);
    } catch (error) {
        if (!(error instanceof SyntaxError)) throw error;
    }

    if (!isAuth(auth)) {
        localStorage.removeItem(AUTH_STORAGE_KEY);
        console.warn("Invalid saved authentication data was cleared. Please sign in again.");
        return null;
    }

    try {
        const response = await getUserProfile(auth.jwt);
        if (response.status === 200) return auth;
    } catch (error) {
        if (!isCurrent()) return null;
        const status =
            typeof error === "object" &&
            error !== null &&
            "response" in error &&
            typeof error.response === "object" &&
            error.response !== null &&
            "status" in error.response &&
            typeof error.response.status === "number"
                ? error.response.status
                : undefined;
        if (status !== 401 && status !== 403) {
            console.error("Could not verify saved authentication data.", error);
            return null;
        }
    }

    if (!isCurrent()) return null;
    localStorage.removeItem(AUTH_STORAGE_KEY);
    console.warn("Saved authentication is no longer valid. Please sign in again.");
    return null;
}

function isAuth(value: unknown): value is Auth {
    return (
        typeof value === "object" &&
        value !== null &&
        "username" in value &&
        typeof value.username === "string" &&
        "jwt" in value &&
        typeof value.jwt === "string" &&
        value.jwt.length > 0
    );
}

export function AuthProvider({ children }: { children: React.ReactNode }) {
    const navigate = useNavigate();
    const [auth, setAuth] = React.useState<Auth | null>(null);
    const authValidationVersion = React.useRef(0);

    React.useEffect(() => {
        let active = true;
        const validationVersion = ++authValidationVersion.current;
        getStoredAuth(() => active && authValidationVersion.current === validationVersion).then(
            (storedAuth) => {
                if (active && authValidationVersion.current === validationVersion)
                    setAuth(storedAuth);
            },
        );

        return () => {
            active = false;
            if (authValidationVersion.current === validationVersion)
                authValidationVersion.current += 1;
        };
    }, []);

    const register = React.useCallback(
        async (username: string, password: string): Promise<void> => {
            const res = await createUser(username, password);
            const res2 = await login(username, password);
        },
        [],
    );

    const login = React.useCallback(
        async (username: string, password: string): Promise<void> => {
            authValidationVersion.current += 1;
            const res = await loginUser(username, password);
            const cred = { username, jwt: res.data.jwt };

            localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(cred));
            setAuth(cred);

            navigate("/", { replace: true });
        },
        [navigate],
    );

    const logout = React.useCallback(() => {
        authValidationVersion.current += 1;
        localStorage.removeItem(AUTH_STORAGE_KEY);
        setAuth(null);
    }, []);

    const value: AuthContextValue = { auth, register, login, logout };

    return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
    const context = React.useContext(AuthContext);

    if (!context) {
        throw new Error("useAuthState must be used inside AuthStateProvider");
    }

    return context;
}
