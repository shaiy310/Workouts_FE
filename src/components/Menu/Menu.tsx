import React from "react";
import { Link, NavLink } from "react-router-dom";

import "./Menu.css";
import { useAuth } from "../../features/auth/AuthProvider";

function Menu() {
    const { auth } = useAuth();

    const [isSidebarOpen, setIsSidebarOpen] = React.useState(false);
    const closeSidebarOnMobile = () => {
        if (window.innerWidth <= 760) {
            setIsSidebarOpen(false);
        }
    };

    return (
        <aside className={`app-sidebar${isSidebarOpen ? " open" : ""}`}>
            <button
                type="button"
                className="sidebar-toggle"
                aria-label={isSidebarOpen ? "Close navigation menu" : "Open navigation menu"}
                onClick={() => setIsSidebarOpen((open) => !open)}
            >
                {isSidebarOpen ? "✕" : "☰"}
            </button>
            {isSidebarOpen && (
                <>
                    <div className="sidebar-header">
                        <p className="app-eyebrow">YOUR TRAINING SPACE</p>
                        <Link to="/" onClick={closeSidebarOnMobile}>
                            <h1>Fit1337</h1>
                        </Link>
                    </div>
                    {auth?.username ? `Hello ${auth.username}` : ""}
                </>
            )}
            <nav className="app-navigation" aria-label="Main navigation">
                <NavLink to="/auth" onClick={closeSidebarOnMobile}>
                    Auth
                </NavLink>
                <NavLink to="/profile" onClick={closeSidebarOnMobile}>
                    Profile
                </NavLink>
                <NavLink to="/" end onClick={closeSidebarOnMobile}>
                    Workout Plan
                </NavLink>
                <NavLink to="/builder" end onClick={closeSidebarOnMobile}>
                    Workouts
                </NavLink>
                <NavLink to="/calendar" onClick={closeSidebarOnMobile}>
                    Calendar
                </NavLink>
                <NavLink to="/exercises" onClick={closeSidebarOnMobile}>
                    Exercises
                </NavLink>
            </nav>
        </aside>
    );
}

export default Menu;
