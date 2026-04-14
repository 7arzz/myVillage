import { villageData } from "../data/data";
import { motion } from "framer-motion";
import * as Icons from "lucide-react";
import villageImg from "../assets/village.jpg";
import { ArrowRight, Star, ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import { useSEO } from "../hooks/useSEO";

export default function Home() {
  const { stats, news } = villageData;
  useSEO(
    "Beranda",
    `Portal resmi Desa ${villageData.name}. Temukan informasi penduduk, dana desa, berita terkini, dan layanan administrasi — semua dalam satu tempat.`
  );

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.15 },
    },
  };

  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 },
  };

  return (
    <div style={{ paddingBottom: "100px" }}>
      {/* Hero Section */}
      <section
        style={{
          textAlign: "center",
          position: "relative",
          minHeight: "min(90vh, 600px)",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
          backgroundImage: `linear-gradient(rgba(2, 6, 23, 0.7), rgba(2, 6, 23, 0.85)), url(${villageImg})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          borderRadius: "var(--radius-xl)",
          color: "white",
          margin: "0 0 80px 0",
          padding: "clamp(80px, 15vh, 120px) 24px 80px",
          boxShadow: "var(--shadow-xl)",
          overflow: "hidden"
        }}
      >
        {/* Animated decorative elements */}
        <div 
          style={{
            position: "absolute",
            top: "10%",
            left: "5%",
            opacity: 0.2,
            animation: "float 6s infinite ease-in-out"
          }}
        >
          <Star size={40} fill="white" />
        </div>

        <motion.div
           initial={{ opacity: 0, scale: 0.9 }}
           animate={{ opacity: 1, scale: 1 }}
           transition={{ duration: 0.8 }}
           style={{ maxWidth: "900px", zIndex: 2 }}
        >
          <span 
            className="badge badge-primary" 
            style={{ 
              marginBottom: "24px", 
              background: "rgba(255,255,255,0.1)", 
              color: "white",
              border: "1px solid rgba(255,255,255,0.2)",
              backdropFilter: "blur(10px)"
            }}
          >
            Selamat Datang di Portal Resmi
          </span>
          
          <h1
            style={{
              color: "white",
              textShadow: "0 10px 30px rgba(0,0,0,0.5)",
              marginBottom: "24px",
              lineHeight: 1.05
            }}
          >
            Wujudkan Masa Depan <br />
            <span className="text-gradient" style={{ filter: "brightness(1.5)" }}>Digital Desa {villageData.name}</span>
          </h1>

          <p
            style={{
              fontSize: "1.25rem",
              color: "rgba(255, 255, 255, 0.8)",
              maxWidth: "650px",
              margin: "0 auto 48px",
              textShadow: "0 2px 10px rgba(0,0,0,0.3)",
              fontWeight: 500
            }}
          >
            Pusat layanan informasi digital terpadu untuk mempermudah administrasi, 
            transparansi dana, dan pemberdayaan ekonomi masyarakat.
          </p>

          <div style={{ display: "flex", gap: "20px", justifyContent: "center", flexWrap: "wrap" }}>
            <Link to="/administrasi">
              <button className="btn btn-primary" style={{ padding: "16px 36px", fontSize: "1.1rem" }}>
                Layanan Publik <ArrowRight size={20} />
              </button>
            </Link>
            <Link to="/profil">
              <button
                className="btn btn-outline"
                style={{
                  border: "1px solid rgba(255, 255, 255, 0.3)",
                  background: "rgba(255, 255, 255, 0.1)",
                  color: "white",
                  padding: "16px 36px",
                  fontSize: "1.1rem"
                }}
              >
                Jelajahi Profil
              </button>
            </Link>
          </div>
        </motion.div>
      </section>

      {/* Stats Section */}
      <motion.section
        className="section"
        variants={container}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: "-100px" }}
      >
        <div style={{ textAlign: "center", marginBottom: "60px" }}>
          <h2 style={{ marginBottom: "16px" }}>Desa dalam <span className="text-gradient">Angka</span></h2>
          <p>Potensi dan demografi yang terus berkembang setiap waktu.</p>
        </div>
        
        <div className="grid-cols-4">
          {stats.map((stat) => {
            const Icon = Icons[stat.icon];
            return (
              <motion.div
                variants={item}
                key={stat.label}
                className="glass-card"
                style={{ padding: "40px 32px", textAlign: "center" }}
              >
                <div
                  style={{
                    color: "var(--primary)",
                    marginBottom: "24px",
                    background: "var(--primary-glow)",
                    width: "64px",
                    height: "64px",
                    borderRadius: "20px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    margin: "0 auto 24px",
                    boxShadow: "inset 0 0 20px rgba(99, 102, 241, 0.1)"
                  }}
                >
                  <Icon size={32} />
                </div>
                <h3 style={{ margin: "0 0 8px", fontSize: "2.5rem", fontWeight: 800 }}>{stat.value}</h3>
                <p style={{ color: "var(--text-muted)", fontWeight: 600, fontSize: "1rem" }}>
                  {stat.label}
                </p>
              </motion.div>
            );
          })}
        </div>
      </motion.section>

      {/* Featured News Section */}
      <section className="section">
        <div
          className="flex-responsive"
          style={{
            justifyContent: "space-between",
            gap: "24px",
            marginBottom: "60px",
          }}
        >
          <div>
            <h2 style={{ margin: 0 }}>
              Kabar <span className="text-gradient">Terkini</span>
            </h2>
            <p style={{ marginTop: "12px" }}>
              Ikuti perkembangan terbaru mengenai program dan berita desa.
            </p>
          </div>
          <Link to="/berita">
            <button
              className="btn btn-outline"
              style={{ padding: "12px 24px" }}
            >
              Lihat Semua Berita <ArrowUpRight size={18} />
            </button>
          </Link>
        </div>

        <div className="grid-cols-3">
          {news.map((item) => (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              key={item.id}
              className="glass-card"
              style={{
                display: "flex",
                flexDirection: "column",
                height: "100%",
              }}
            >
              <div
                style={{
                  height: "240px",
                  width: "100%",
                  overflow: "hidden"
                }}
              >
                <img
                  src={item.image}
                  alt={item.title}
                  style={{
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                    transition: "transform 0.7s ease",
                  }}
                  className="hover-zoom"
                />
              </div>
              <div
                style={{
                  padding: "32px",
                  flex: 1,
                  display: "flex",
                  flexDirection: "column",
                }}
              >
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    marginBottom: "16px",
                    fontSize: "0.85rem",
                    fontWeight: 700,
                  }}
                >
                  <span className="badge badge-primary">{item.category}</span>
                  <span style={{ color: "var(--text-dim)" }}>
                    {new Date(item.date).toLocaleDateString("id-ID", {
                      month: "short",
                      day: "numeric",
                      year: "numeric",
                    })}
                  </span>
                </div>
                <h3
                  style={{
                    fontSize: "1.4rem",
                    marginBottom: "16px",
                    lineHeight: 1.3
                  }}
                >
                  {item.title}
                </h3>
                <p
                  style={{
                    fontSize: "1rem",
                    marginBottom: "24px",
                    flex: 1,
                  }}
                >
                  {item.excerpt}
                </p>
                <button
                  style={{
                    background: "none",
                    border: "none",
                    color: "var(--primary)",
                    fontWeight: 700,
                    display: "flex",
                    alignItems: "center",
                    gap: "8px",
                    fontSize: "0.95rem",
                    cursor: "pointer",
                    padding: 0,
                    transition: "gap 0.3s ease"
                  }}
                  className="read-more-btn"
                >
                  Baca Selengkapnya <ArrowRight size={16} />
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section
        className="glass-card"
        style={{
          padding: "100px 40px",
          textAlign: "center",
          background: "linear-gradient(135deg, var(--bg-card), var(--primary-glow))",
          marginTop: "80px",
          border: "1px solid var(--primary)",
          position: "relative",
          overflow: "hidden"
        }}
      >
        {/* Visual accents */}
        <div style={{ position: "absolute", top: "-50px", right: "-50px", width: "200px", height: "200px", borderRadius: "50%", background: "var(--primary-glow)", filter: "blur(50px)" }} />
        
        <div style={{ position: "relative", zIndex: 2 }}>
          <h2 style={{ maxWidth: "700px", margin: "0 auto 24px", lineHeight: 1.1 }}>
            Mari Berkolaborasi untuk <span className="text-gradient">Desa {villageData.name}</span> yang Lebih Maju
          </h2>
          <p
            style={{
              maxWidth: "550px",
              margin: "0 auto 48px",
              fontSize: "1.2rem",
            }}
          >
            Suara dan aspirasi Anda adalah kunci pendorong kemajuan desa kita. 
            Sampaikan masukan, ide, atau pengaduan secara langsung.
          </p>
          <div className="flex-responsive" style={{ gap: "20px", justifyContent: "center" }}>
            <Link to="/kontak" style={{ width: "100%" }}>
              <button
                className="btn btn-primary"
                style={{ padding: "16px 40px", fontSize: "1.1rem" }}
              >
                Hubungi Kami Sekarang
              </button>
            </Link>
          </div>
        </div>
      </section>

      <style>{`
        .hover-zoom:hover {
          transform: scale(1.1);
        }
        .read-more-btn:hover {
          gap: 12px !important;
        }
      `}</style>
    </div>
  );
}
