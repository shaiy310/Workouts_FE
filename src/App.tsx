import React from "react";

import "./App.css";

import { AppStateProvider } from "./features/app/AppStateProvider";
import { AppRoutes } from "./features/app/AppRoutes";
import Menu from "./components/Menu/Menu";
import { AuthProvider } from "./features/auth/AuthProvider";
import { LightLines } from "./components/ui/LightLines";
import { NotificationProvider } from "./components/Shared/Notification";

function App() {
    return (
        <AuthProvider>
            <NotificationProvider>
                <LightLines className="app-background" gradientFrom="var(--backdrop-start)" gradientTo="var(--backdrop-end)"/>
                <div className="app-shell">
                    <Menu />

                    <main className="app-main-content">
                        <AppStateProvider>
                            <AppRoutes />
                        </AppStateProvider>
                    </main>
                </div>
            </NotificationProvider>
        </AuthProvider>
    );
}

export default App;
