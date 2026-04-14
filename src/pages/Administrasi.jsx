import {
  BookOpen,
  CheckCircle,
  ArrowRight,
  ShieldCheck,
  FileText,
  Clock,
  ExternalLink,
} from "lucide-react";
import { Link } from "react-router-dom";
import { villageData } from "../data/data.js";
import { motion } from "framer-motion";
import { useSEO } from "../hooks/useSEO";

export default function Administrasi() {
  const { administrasi } = villageData;
  useSEO(
    "Layanan Administrasi",
    `Panduan layanan administrasi Desa ${villageData.name}: prosedur dan syarat pembuatan KTP, Kartu Keluarga (KK), surat pengantar SKCK, dan dokumen kependudukan lainnya.`
  );

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.15 },
    },
  };

  const itemAnim = {
    hidden: { opacity: 0, x: -20 },
    show: { opacity: 1, x: 0 },
  };

  return (
    <div className="admin-wrapper">
      <header className="admin-header">
        <span className="badge badge-primary" style={{ marginBottom: "20px" }}>
          Pusat Layanan Terpadu
        </span>
        <h1 style={{ marginBottom: "16px" }}>
          Panduan <span className="text-gradient">Administrasi Desa</span>
        </h1>
        <p
          style={{
            color: "var(--text-muted)",
            fontSize: "1.2rem",
            maxWidth: "750px",
            margin: "0 auto",
            lineHeight: 1.6,
          }}
        >
          Informasi komprehensif mengenai prosedur, dokumen persyaratan, dan
          mekanisme tata kelola administrasi kependudukan di Desa{" "}
          {villageData.name}.
        </p>
      </header>

      <motion.section
        variants={container}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
        style={{ display: "grid", gap: "40px" }}
      >
        {administrasi.map((item, idx) => (
          <motion.div
            variants={itemAnim}
            key={item.id}
            className="glass-card admin-card-grid admin-card"
          >
            {/* Index number accent */}
            <div
              style={{
                position: "absolute",
                top: "-20px",
                right: "-10px",
                fontSize: "12rem",
                fontWeight: 900,
                color: "var(--primary-glow)",
                opacity: 0.3,
                zIndex: 0,
                pointerEvents: "none",
                userSelect: "none",
              }}
            >
              0{idx + 1}
            </div>

            <div style={{ position: "relative", zIndex: 1 }}>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "16px",
                  marginBottom: "32px",
                }}
              >
                <div
                  style={{
                    background: "var(--primary-glow)",
                    color: "var(--primary)",
                    padding: "14px",
                    borderRadius: "16px",
                    boxShadow: "inset 0 0 10px rgba(99, 102, 241, 0.1)",
                  }}
                >
                  <FileText size={28} />
                </div>
                <h2 style={{ margin: 0, fontSize: "2rem", fontWeight: 800 }}>
                  {item.title}
                </h2>
              </div>

              <div style={{ marginBottom: "40px" }}>
                <h3
                  style={{
                    fontSize: "0.9rem",
                    textTransform: "uppercase",
                    letterSpacing: "0.1em",
                    marginBottom: "24px",
                    display: "flex",
                    alignItems: "center",
                    gap: "10px",
                    color: "var(--text-dim)",
                  }}
                >
                  <ShieldCheck size={18} color="var(--primary)" /> Dokumen
                  Persyaratan
                </h3>
                <ul style={{ listStyle: "none", padding: 0 }}>
                  {item.requirements.map((req, idx) => (
                    <li
                      key={idx}
                      style={{
                        display: "flex",
                        alignItems: "flex-start",
                        gap: "14px",
                        marginBottom: "16px",
                        color: "var(--text-main)",
                        fontWeight: 500,
                        fontSize: "1.05rem",
                      }}
                    >
                      <CheckCircle
                        size={18}
                        style={{ color: "var(--secondary)", marginTop: "4px" }}
                      />
                      {req}
                    </li>
                  ))}
                </ul>
              </div>

              <div
                style={{
                  display: "flex",
                  gap: "16px",
                  alignItems: "center",
                  color: "var(--text-dim)",
                  fontSize: "0.9rem",
                  fontWeight: 600,
                }}
              >
                <Clock size={16} /> Estimasi Waktu: 2-3 Hari Kerja
              </div>
            </div>

            <div className="admin-steps-container">
              <h3
                style={{
                  fontSize: "0.9rem",
                  textTransform: "uppercase",
                  letterSpacing: "0.1em",
                  marginBottom: "32px",
                  display: "flex",
                  alignItems: "center",
                  gap: "10px",
                  color: "var(--text-dim)",
                }}
              >
                <BookOpen size={18} color="var(--primary)" /> Alur Pelayanan
              </h3>
              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  gap: "24px",
                }}
              >
                {item.steps.map((step, idx) => (
                  <div
                    key={idx}
                    style={{
                      display: "flex",
                      gap: "20px",
                      alignItems: "flex-start",
                    }}
                  >
                    <div
                      style={{
                        width: "36px",
                        height: "36px",
                        borderRadius: "12px",
                        background: "var(--primary)",
                        color: "white",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        fontSize: "1rem",
                        fontWeight: 800,
                        flexShrink: 0,
                        boxShadow: "0 4px 10px rgba(99, 102, 241, 0.3)",
                      }}
                    >
                      {idx + 1}
                    </div>
                    <p
                      style={{
                        margin: 0,
                        fontSize: "1.05rem",
                        lineHeight: 1.5,
                        color: "var(--text-muted)",
                      }}
                    >
                      {step}
                    </p>
                  </div>
                ))}
              </div>

              <button
                className="btn btn-outline"
                style={{
                  marginTop: "40px",
                  width: "100%",
                  justifyContent: "space-between",
                  height: "54px",
                }}
              >
                Lihat Contoh Formulir <ExternalLink size={18} />
              </button>
            </div>
          </motion.div>
        ))}
      </motion.section>

      <section className="glass-card admin-faq-section">
        <div className="admin-faq-content">
          <h2 style={{ marginBottom: "20px" }}>Ada Pertanyaan Khusus?</h2>
          <p
            style={{
              maxWidth: "600px",
              margin: "0 auto 40px",
              color: "var(--text-muted)",
            }}
          >
            Jika Anda memerlukan bantuan tambahan atau memiliki kasus
            administrasi khusus, jangan ragu untuk berkonsultasi dengan staf
            kami secara online.
          </p>
          <Link to="/kontak">
            <button
              className="btn btn-primary"
              style={{ padding: "16px 48px" }}
            >
              Hubungi Admin Layanan <ArrowRight size={20} />
            </button>
          </Link>
        </div>
      </section>

      <style>{`
        .admin-wrapper { padding-bottom: 100px; }
        .admin-header { margin-bottom: 80px; text-align: center; }
        .admin-card {
          padding: 48px;
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 64px;
          position: relative;
          overflow: hidden;
        }
        .admin-steps-container {
          background: rgba(0,0,0,0.015);
          padding: 48px;
          border-radius: var(--radius-md);
          border: 1px solid var(--border);
          box-shadow: inset 0 0 20px rgba(0,0,0,0.01);
          position: relative;
          z-index: 1;
        }
        .admin-faq-section { margin-top: 80px; text-align: center; }
        .admin-faq-content { padding: 60px 40px; }

        @media (max-width: 1024px) {
          .admin-card { grid-template-columns: 1fr !important; gap: 40px !important; }
        }
        @media (max-width: 768px) {
          .admin-wrapper { padding-bottom: 60px; }
          .admin-header { margin-bottom: 40px; }
          .admin-card { padding: 24px; gap: 32px !important; }
          .admin-steps-container { padding: 24px; }
          .admin-faq-section { margin-top: 40px; }
          .admin-faq-content { padding: 32px 20px; }
          .admin-card-number { top: -10px !important; right: -5px !important; font-size: 8rem !important; }
        }
      `}</style>
    </div>
  );
}
