import React from 'react';
import { NavLink } from 'react-router-dom';

import './Menu.css';

function Menu() {
  const [isSidebarOpen, setIsSidebarOpen] = React.useState(false);
  const closeSidebarOnMobile = () => {
    if (window.innerWidth <= 760) {
      setIsSidebarOpen(false);
    }
  };

  return (
    <aside className={`app-sidebar${isSidebarOpen ? ' open' : ''}`}>
      <button
        type="button"
        className="sidebar-toggle"
        aria-label={isSidebarOpen ? 'Close navigation menu' : 'Open navigation menu'}
        onClick={() => setIsSidebarOpen((open) => !open)}
      >
        {isSidebarOpen ? '✕' : '☰'}
      </button>
      {isSidebarOpen && (
        <div className="sidebar-header">
          <p className="app-eyebrow">YOUR TRAINING SPACE</p>
          <h1>Workout Planner</h1>
        </div>
      )}

      <nav className="app-navigation" aria-label="Main navigation">
        <NavLink to="/signup" onClick={closeSidebarOnMobile}>
          Signup
        </NavLink>
        <NavLink to="/" end onClick={closeSidebarOnMobile}>
          Workouts
        </NavLink>
        <NavLink to="/builder" end onClick={closeSidebarOnMobile}>
          Workout Builder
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