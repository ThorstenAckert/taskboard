/* Projekt TaskCard */

import { NavLink, Outlet } from "react-router";

function Layout() {
  return (
    <main className="board">
      <h1 className="board__title">TaskBoard</h1>

      <nav className="nav">
        <NavLink to="/" className="nav__link">
          Aufgaben
        </NavLink>
        <NavLink to="/info" className="nav__link">
          Info
        </NavLink>
      </nav>

      <Outlet />
    </main>
  );
}

export default Layout;
