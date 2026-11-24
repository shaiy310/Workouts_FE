import React from "react";
import { getUserProfile, loginUser } from "../../services/api";
import { useNavigate } from "react-router-dom";

const AuthContext = React.createContext(null);
const AUTH_STORAGE_KEY = "auth";

async function getStoredAuth(isCurrent = () => true) {
    const storedAuth = localStorage.getItem(AUTH_STORAGE_KEY);
    if (!storedAuth) return null;

    let auth;
    try {
        auth = JSON.parse(storedAuth);
    } catch (error) {
        if (!(error instanceof SyntaxError)) throw error;
    }

    if (!auth || typeof auth.username !== "string" || typeof auth.jwt !== "string" || !auth.jwt) {
        localStorage.removeItem(AUTH_STORAGE_KEY);
        console.warn("Invalid saved authentication data was cleared. Please sign in again.");
        return null;
    }

    try {
        const response = await getUserProfile(auth.jwt);
        if (response.status === 200) return auth;
    } catch (error) {
        if (!isCurrent()) return null;
        if (![401, 403].includes(error.response?.status)) {
            console.error("Could not verify saved authentication data.", error);
            return null;
        }
    }

    if (!isCurrent()) return null;
    localStorage.removeItem(AUTH_STORAGE_KEY);
    console.warn("Saved authentication is no longer valid. Please sign in again.");
    return null;
}

export function AuthProvider({ children }) {
    const navigate = useNavigate();
    const [auth, setAuth] = React.useState(null);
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

    const doLogin = React.useCallback(
        async (username, password) => {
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
