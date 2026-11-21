import React from "react";
import { loginUser } from "../../services/api";
import { useNavigate } from "react-router-dom";

const AuthContext = React.createContext(null);
const AUTH_STORAGE_KEY = "auth";

function getStoredAuth() {
    const storedAuth = localStorage.getItem(AUTH_STORAGE_KEY);
    if (!storedAuth) return null;

    try {
        const auth = JSON.parse(storedAuth);
        if (auth && typeof auth.username === "string" && typeof auth.jwt === "string" && auth.jwt)
            return auth;
    } catch (error) {
        if (!(error instanceof SyntaxError)) throw error;
    }

    localStorage.removeItem(AUTH_STORAGE_KEY);
    console.warn("Invalid saved authentication data was cleared. Please sign in again.");
    return null;
}

export function AuthProvider({ children }) {
    const navigate = useNavigate();
    const [auth, setAuth] = React.useState(getStoredAuth);

    const doLogin = React.useCallback(async (username, password) => {
        const res = await loginUser(username, password);
        const cred = { username, jwt: res.data.jwt };

        localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(cred));
        setAuth(cred);

        navigate("/", { replace: true });
    }, [navigate]);

    const logout = React.useCallback(() => {
        localStorage.removeItem(AUTH_STORAGE_KEY);
        setAuth(null);
    }, []);

    const value = { auth, login: doLogin, logout };

    return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
    const context = React.useContext(AuthContext);

    if (!context) {
        throw new Error("useAuthState must be used inside AuthStateProvider");
    }

    return context;
}
