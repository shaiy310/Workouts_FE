import React from "react";

import "./App.css";

import { AppStateProvider } from "./features/app/AppStateProvider";
import { AppRoutes } from "./features/app/AppRoutes";
import Menu from "./components/Menu/Menu";
import { AuthProvider } from "./features/auth/AuthProvider";

function App() {
    return (
        <AuthProvider>
            <div className="app-shell">
                <Menu />

                <main className="app-main-content">
                    <AppStateProvider>
                        <AppRoutes />
                    </AppStateProvider>
                </main>
            </div>
        </AuthProvider>
    );
}

export default App;
