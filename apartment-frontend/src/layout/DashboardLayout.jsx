import { NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../auth/AuthContext";

export default function DashboardLayout({ title, menuItems, children }) {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  return (
    <div className="app">
      {/* SOL SIDEBAR */}
      <aside className="sidebar">
        <div className="brand">
          <div className="brand__title">ApartmentApp</div>
          <div className="brand__role">
            Rol: <span>{user?.role}</span>
          </div>
        </div>

        <nav className="menu">
          {menuItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `menu__item ${isActive ? "menu__item--active" : ""}`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>
      </aside>

      {/* SAĞ İÇERİK */}
      <main className="content">
        <header className="topbar">
          <h1 className="pageTitle">{title}</h1>

          <div className="topbar__right">
            <div className="userEmail">{user?.email}</div>
            <button
              className="btn btn--dark"
              onClick={() => {
                logout();
                navigate("/login");
              }}
            >
              Çıkış
            </button>
          </div>
        </header>

        <section className="page">{children}</section>
      </main>
    </div>
  );
}
