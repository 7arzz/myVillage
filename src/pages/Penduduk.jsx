import {
  Users,
  Briefcase,
  GraduationCap,
  MapPin,
  ArrowRight,
  HelpCircle,
} from "lucide-react";
import { villageData } from "../data/data.js";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { useSEO } from "../hooks/useSEO";

export default function Penduduk() {
  const { stats } = villageData;
  useSEO(
    "Data Penduduk",
    `Data kependudukan Desa ${villageData.name}: total ${stats[0]?.value ?? ""} jiwa, struktur usia, profil sosial ekonomi, dan visualisasi demografi warga desa.`
  );

  const demographicItems = [
    {
      label: "Pendidikan",
      value: "85% Lulusan SMA+",
      icon: <GraduationCap size={24} />,
    },
    {
      label: "Pekerjaan Dominan",
      value: "Sektor Agraris & UMKM",
      icon: <Briefcase size={24} />,
    },
    {
      label: "Area Sebaran",
      value: "Dusun Terintegrasi I-V",
      icon: <MapPin size={24} />,
    },
  ];

  return (
    <div style={{ paddingBottom: "100px" }}>
      <header style={{ marginBottom: "80px", textAlign: "center" }}>
        <span className="badge badge-primary" style={{ marginBottom: "20px" }}>
          Wawasan Demografi
        </span>
        <h1 style={{ marginBottom: "16px" }}>
          Statistik <span className="text-gradient">Warga Desa</span>
        </h1>
        <p style={{ maxWidth: "600px", margin: "0 auto", fontSize: "1.15rem" }}>
          Transparansi data kependudukan untuk perencanaan pembangunan desa yang
          lebih inklusif dan berkelanjutan.
        </p>
      </header>

      <section className="grid-cols-4" style={{ marginBottom: "60px" }}>
        {stats.map((stat, idx) => (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.1 }}
            viewport={{ once: true }}
            key={idx}
            className="glass-card"
            style={{
              padding: "40px 32px",
              textAlign: "center",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
            }}
          >
            <div
              style={{
                width: "50px",
                height: "50px",
                borderRadius: "15px",
                background:
                  idx % 2 === 0
                    ? "var(--primary-glow)"
                    : "rgba(16, 185, 129, 0.1)",
                color: idx % 2 === 0 ? "var(--primary)" : "var(--secondary)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                marginBottom: "20px",
              }}
            >
              <Users size={24} />
            </div>
            <h2
              style={{
                fontSize: "2.75rem",
                marginBottom: "8px",
                fontWeight: 800,
              }}
            >
              {stat.value}
            </h2>
            <p
              style={{
                color: "var(--text-dim)",
                fontWeight: 700,
                fontSize: "0.85rem",
                textTransform: "uppercase",
                letterSpacing: "0.05em",
              }}
            >
              {stat.label}
            </p>
          </motion.div>
        ))}
      </section>

      <div
        className="grid-cols-2"
        style={{ gap: "40px", marginBottom: "100px" }}
      >
        <div className="glass-card" style={{ padding: "48px" }}>
          <h3 style={{ marginBottom: "12px" }}>Struktur Usia</h3>
          <p style={{ fontSize: "1rem", marginBottom: "40px" }}>
            Visualisasi komposisi penduduk berdasarkan kelompok umur produktif.
          </p>
          <div
            style={{ display: "flex", flexDirection: "column", gap: "32px" }}
          >
            {[
              {
                label: "Anak-anak (0-14 Tahun)",
                percent: 22,
                color: "var(--primary)",
              },
              {
                label: "Usia Produktif (15-64 Tahun)",
                percent: 65,
                color: "var(--secondary)",
              },
              {
                label: "Lansia (65+ Tahun)",
                percent: 13,
                color: "var(--accent)",
              },
            ].map((age) => (
              <div key={age.label}>
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    marginBottom: "12px",
                    fontSize: "1rem",
                  }}
                >
                  <span style={{ fontWeight: 600, color: "var(--text-main)" }}>
                    {age.label}
                  </span>
                  <span style={{ color: age.color, fontWeight: 800 }}>
                    {age.percent}%
                  </span>
                </div>
                <div
                  style={{
                    height: "14px",
                    background: "rgba(0,0,0,0.05)",
                    borderRadius: "10px",
                    overflow: "hidden",
                  }}
                >
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: `${age.percent}%` }}
                    transition={{ duration: 1.5, ease: "easeOut" }}
                    style={{
                      height: "100%",
                      background: age.color,
                      borderRadius: "10px",
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="glass-card" style={{ padding: "48px" }}>
          <h3 style={{ marginBottom: "12px" }}>Profil Komunal</h3>
          <p style={{ fontSize: "1rem", marginBottom: "40px" }}>
            Gambaran umum karakteristik sosial ekonomi masyarakat desa.
          </p>
          <div
            style={{ display: "grid", gridTemplateColumns: "1fr", gap: "24px" }}
          >
            {demographicItems.map((item, idx) => (
              <div
                key={idx}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "24px",
                  padding: "24px",
                  background: "rgba(0,0,0,0.02)",
                  borderRadius: "var(--radius-sm)",
                  border: "1px solid var(--border)",
                  transition: "var(--transition-fast)",
                }}
                className="list-item"
              >
                <div
                  style={{
                    background: "var(--bg-page)",
                    color: "var(--primary)",
                    padding: "14px",
                    borderRadius: "14px",
                    boxShadow: "var(--shadow-sm)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  {item.icon}
                </div>
                <div>
                  <div
                    style={{
                      color: "var(--text-dim)",
                      fontSize: "0.85rem",
                      fontWeight: 700,
                      textTransform: "uppercase",
                    }}
                  >
                    {item.label}
                  </div>
                  <div
                    style={{
                      fontWeight: 700,
                      fontSize: "1.1rem",
                      color: "var(--text-main)",
                    }}
                  >
                    {item.value}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <section
        className="glass-card"
        style={{
          background: "linear-gradient(135deg, var(--primary), #4f46e5)",
          color: "#fff",
          padding: "80px 40px",
          textAlign: "center",
          borderRadius: "var(--radius-lg)",
        }}
      >
        <div style={{ maxWidth: "800px", margin: "0 auto" }}>
          <div
            style={{
              background: "rgba(255,255,255,0.2)",
              width: "60px",
              height: "60px",
              borderRadius: "50%",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              margin: "0 auto 32px",
            }}
          >
            <HelpCircle size={32} />
          </div>
          <h2 style={{ color: "#fff", marginBottom: "20px" }}>
            Layanan Mandiri Warga
          </h2>
          <p
            style={{
              color: "rgba(255,255,255,0.85)",
              fontSize: "1.1rem",
              marginBottom: "48px",
            }}
          >
            Butuh dokumen kependudukan atau surat keterangan? <br />
            Pelajari persyaratan dan prosedurnya melalui layanan mandiri kami.
          </p>
          <div
            style={{
              display: "flex",
              gap: "20px",
              justifyContent: "center",
              flexWrap: "wrap",
            }}
          >
            <Link to="/administrasi">
              <button
                className="btn"
                style={{
                  background: "#fff",
                  color: "var(--primary)",
                  padding: "16px 32px",
                }}
              >
                Prosedur Dokumen{" "}
                <ArrowRight size={18} style={{ marginLeft: "8px" }} />
              </button>
            </Link>
            <Link to="/kontak">
              <button
                className="btn"
                style={{
                  background: "rgba(255,255,255,0.15)",
                  border: "1px solid rgba(255,255,255,0.3)",
                  color: "#fff",
                  padding: "16px 32px",
                }}
              >
                Hubungi Petugas
              </button>
            </Link>
          </div>
        </div>
      </section>

      <style>{`
        .list-item:hover {
          transform: translateX(10px);
          border-color: var(--primary);
          background: var(--bg-card);
        }
        @media (max-width: 1024px) {
          .grid-cols-2 { gap: 32px !important; }
        }
        @media (max-width: 768px) {
          .glass-card { padding: 32px !important; }
        }
        @media (max-width: 480px) {
          .glass-card { padding: 24px !important; }
          .list-item { padding: 16px !important; gap: 16px !important; }
          .list-item:hover { transform: none; }
        }
      `}</style>
    </div>
  );
}
