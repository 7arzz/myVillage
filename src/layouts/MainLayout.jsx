import Navbar from "../components/Navbar";
import { motion, AnimatePresence } from "framer-motion";
import { useLocation } from "react-router-dom";
import { villageData } from "../data/data.js";

export default function MainLayout({ children }) {
  const { pathname } = useLocation();

  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Background blobs for depth */}
      <div className="blob" style={{ top: "-100px", left: "-100px" }} />
      <div
        className="blob"
        style={{
          bottom: "-100px",
          right: "-100px",
          background: "rgba(236, 72, 153, 0.1)",
        }}
      />

      <Navbar />

      <main style={{ marginTop: "100px", flex: 1, zIndex: 1 }}>
        <AnimatePresence mode="wait">
          <motion.div
            key={pathname}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -30 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className="container"
            style={{ padding: "60px 24px" }}
          >
            {children}
          </motion.div>
        </AnimatePresence>
      </main>

      <footer
        className="section"
        style={{
          borderTop: "1px solid var(--border)",
          background: "rgba(255, 255, 255, 0.05)",
          backdropFilter: "blur(10px)",
          WebkitBackdropFilter: "blur(10px)",
          zIndex: 1,
        }}
      >
        <div className="container" style={{ textAlign: "center" }}>
          <h2 style={{ fontSize: "1.75rem", marginBottom: "16px" }}>
            Desa <span className="text-gradient">{villageData.name}</span>
          </h2>

          <p
            style={{
              color: "var(--text-muted)",
              marginTop: "12px",
              fontSize: "1rem",
              maxWidth: "500px",
              margin: "0 auto",
            }}
          >
            Membangun masa depan yang berkelanjutan melalui transparansi digital
            dan pemberdayaan masyarakat.
          </p>

          <div
            style={{
              marginTop: "48px",
              fontSize: "0.85rem",
              textTransform: "uppercase",
              letterSpacing: "0.15em",
              color: "var(--text-dim)",
              fontWeight: 600,
            }}
          >
            © 2024 Pemerintah {villageData.name}. Digital Village Platform.
          </div>
        </div>
      </footer>
    </div>
  );
}
