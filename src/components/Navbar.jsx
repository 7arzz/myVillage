import { Link, useLocation } from "react-router-dom";
import {
  LayoutDashboard,
  Users,
  UserCircle,
  ReceiptText,
  Newspaper,
  PhoneCall,
  Home,
  BookOpen,
  Sun,
  Moon,
} from "lucide-react";
import { useTheme } from "../context/ThemeContext";
import { villageData } from "../data/data";

export default function Navbar() {
  const { theme, toggleTheme } = useTheme();
  const location = useLocation();

  const navItems = [
    { name: "Home", path: "/", icon: <Home size={18} /> },
    { name: "Profil", path: "/profil", icon: <UserCircle size={18} /> },
    { name: "Penduduk", path: "/penduduk", icon: <Users size={18} /> },
    { name: "Dana", path: "/dana", icon: <ReceiptText size={18} /> },
    { name: "Berita", path: "/berita", icon: <Newspaper size={18} /> },
    {
      name: "Administrasi",
      path: "/administrasi",
      icon: <BookOpen size={18} />,
    },
    { name: "Kontak", path: "/kontak", icon: <PhoneCall size={18} /> },
  ];

  return (
    <nav
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        zIndex: 1000,
        minHeight: "80px",
        padding: "10px 0",
        background: "var(--bg-nav)",
        backdropFilter: "blur(20px)",
        WebkitBackdropFilter: "blur(20px)",
        borderBottom: "1px solid var(--border)",
        display: "flex",
        alignItems: "center",
      }}
    >
      <div
        className="container navbar-container"
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <Link
          to="/"
          style={{
            textDecoration: "none",
            display: "flex",
            alignItems: "center",
            gap: "12px",
          }}
        >
          <div
            className="badge badge-primary bounce-on-hover"
            style={{
              padding: "10px",
              borderRadius: "14px",
              background: "var(--primary)",
              color: "white",
            }}
          >
            <LayoutDashboard size={24} />
          </div>
          <span
            style={{
              fontWeight: 800,
              fontSize: "1.4rem",
              fontFamily: "'Outfit', sans-serif",
              color: "var(--text-main)",
              letterSpacing: "-0.02em",
            }}
          >
            Desa <span className="text-gradient">{villageData.name}</span>
          </span>
        </Link>

        <div
          className="nav-links nav-links-wrapper"
          style={{
            display: "flex",
            gap: "4px",
            alignItems: "center",
            background: "rgba(0,0,0,0.03)",
            padding: "6px",
            borderRadius: "var(--radius-md)",
            border: "1px solid var(--border)",
          }}
        >
          {navItems.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              className={`nav-item ${location.pathname === item.path ? "active" : ""}`}
              style={{
                display: "flex",
                alignItems: "center",
                gap: "8px",
                padding: "10px 18px",
                textDecoration: "none",
                fontSize: "0.95rem",
                fontWeight: 600,
                borderRadius: "var(--radius-sm)",
                color:
                  location.pathname === item.path
                    ? "var(--primary)"
                    : "var(--text-muted)",
                background:
                  location.pathname === item.path
                    ? "var(--bg-page)"
                    : "transparent",
                boxShadow:
                  location.pathname === item.path ? "var(--shadow-sm)" : "none",
                transition: "var(--transition-fast)",
              }}
            >
              {item.icon}
              <span className="nav-text">{item.name}</span>
            </Link>
          ))}

          <div
            style={{
              width: "1px",
              height: "24px",
              background: "var(--border)",
              margin: "0 8px",
            }}
          />

          <button
            onClick={toggleTheme}
            className="btn-icon"
            style={{
              background: "var(--bg-page)",
              border: "1px solid var(--border)",
              color: "var(--text-main)",
              width: "42px",
              height: "42px",
              borderRadius: "12px",
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              transition: "var(--transition-fast)",
              boxShadow: "var(--shadow-sm)",
            }}
            title={`Switch to ${theme === "light" ? "dark" : "light"} mode`}
          >
            {theme === "light" ? <Moon size={20} /> : <Sun size={20} />}
          </button>
        </div>
      </div>

      <style>{`
        .bounce-on-hover:hover {
          transform: scale(1.1) rotate(5deg);
        }
        .btn-icon:hover {
          transform: translateY(-2px);
          border-color: var(--primary);
          color: var(--primary);
        }
        @media (max-width: 1024px) {
          .nav-text { display: none; }
          .nav-item { padding: 10px !important; }
        }
        @media (max-width: 768px) {
          .nav-links { gap: 2px; }
        }
      `}</style>
    </nav>
  );
}
