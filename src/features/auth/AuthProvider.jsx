import React from "react";
import { loginUser } from "../../services/api";
import { useNavigate } from "react-router-dom";

const AuthContext = React.createContext(null);

export function AuthProvider({ children }) {
    const navigate = useNavigate();
    const [auth, setAuth] = React.useState();

    const doLogin = React.useCallback(async (username, password) => {
        const res = await loginUser(username, password);
        const cred = { username, jwt: res.data.jwt };

        localStorage.setItem("auth", cred);
        setAuth(cred);

        navigate("/", { replace: true });
    }, []);

    const logout = React.useCallback(() => {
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
