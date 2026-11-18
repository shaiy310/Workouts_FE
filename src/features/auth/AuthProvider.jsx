import React from "react";

const AuthContext = React.createContext(null);

export function AuthProvider({ children }) {
    const [auth, setAuth] = React.useState();

    const login = React.useCallback((username, jwt) => {
        setAuth({ username, jwt });
        return true;
    }, []);

    const logout = React.useCallback(() => {
        setAuth(null);
    }, []);

    const value = { auth, login, logout };

    return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
    const context = React.useContext(AuthContext);

    if (!context) {
        throw new Error("useAuthState must be used inside AuthStateProvider");
    }

    return context;
}
