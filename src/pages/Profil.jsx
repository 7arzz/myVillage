import { Shield, Target, Award, PlayCircle } from "lucide-react";
import { villageData } from "../data/data.js";
import { useSEO } from "../hooks/useSEO";

export default function Profil() {
  const { vision, mission } = villageData;
  useSEO(
    "Profil Desa",
    `Profil resmi Desa ${villageData.name}: visi, misi, sejarah, dan informasi perangkat desa. Didirikan tahun 1928 dengan nilai gotong royong dan kemandirian.`
  );

  return (
    <div
      style={{ maxWidth: "1000px", margin: "0 auto", paddingBottom: "100px" }}
    >
      <header style={{ textAlign: "center", marginBottom: "80px" }}>
        <div className="badge badge-primary" style={{ marginBottom: "20px" }}>
          Tentang Kami
        </div>
        <h1 style={{ fontSize: "3.5rem" }}>
          Profil <span className="text-gradient">Desa {villageData.name}</span>
        </h1>
        <p
          style={{
            fontSize: "1.1rem",
            color: "var(--text-muted)",
            maxWidth: "700px",
            margin: "0 auto",
          }}
        >
          Desa {villageData.name} memiliki sejarah yang kaya akan nilai-nilai
          gotong royong dan kemandirian. Kami bertekad untuk terus maju
          menghadapi tantangan zaman namun tetap berpijak pada tradisi luhur
          kami.
        </p>
      </header>

      <section
        className="grid-cols-2"
        style={{ gap: "40px", marginBottom: "100px" }}
      >
        <div
          className="glass-card"
          style={{
            padding: "40px",
            background:
              "linear-gradient(135deg, var(--bg-card), var(--primary-glow))",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "16px",
              marginBottom: "24px",
              color: "var(--primary)",
            }}
          >
            <Target size={32} />
            <h2 style={{ marginBottom: 0 }}>Visi Kami</h2>
          </div>
          <p
            style={{ fontSize: "1.25rem", fontWeight: 500, lineHeight: "1.6" }}
          >
            "{vision}"
          </p>
        </div>

        <div className="glass-card" style={{ padding: "40px" }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "16px",
              marginBottom: "24px",
              color: "var(--secondary)",
            }}
          >
            <Shield size={32} />
            <h2 style={{ marginBottom: 0 }}>Misi Kami</h2>
          </div>
          <ul style={{ padding: 0, margin: 0, listStyle: "none" }}>
            {mission.map((item, index) => (
              <li
                key={index}
                style={{
                  display: "flex",
                  alignItems: "flex-start",
                  gap: "12px",
                  marginBottom: "16px",
                  fontSize: "0.95rem",
                }}
              >
                <span
                  style={{
                    minWidth: "24px",
                    height: "24px",
                    background: "var(--secondary)",
                    color: "#fff",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    borderRadius: "50%",
                    fontSize: "0.75rem",
                    fontWeight: 700,
                    marginTop: "2px",
                  }}
                >
                  {index + 1}
                </span>
                {item}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section
        className="section"
        style={{
          background: "rgba(0,0,0,0.01)",
          borderRadius: "var(--radius-lg)",
          border: "1px solid var(--border)",
          padding: "60px 40px",
        }}
      >
        <div style={{ display: "flex", gap: "60px", alignItems: "center" }}>
          <div style={{ flex: 1 }}>
            <h2 style={{ marginBottom: "24px" }}>
              Sejarah <span className="text-gradient">Singkat</span>
            </h2>
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                gap: "20px",
                color: "var(--text-muted)",
                fontSize: "1rem",
                lineHeight: "1.8",
              }}
            >
              <p>
                Didirikan pada tahun 1928, Desa {villageData.name} awalnya merupakan
                sebuah wilayah perkebunan karet yang luas. Seiring berjalannya
                waktu, wilayah ini berkembang menjadi pusat pemukiman mandiri
                dengan komunitas agraris yang kuat.
              </p>
              <p>
                Pemberian nama "{villageData.name}" diambil dari bahasa Sunda purba yang
                berarti "Gunung yang Berlimpah Keuntungan", mencerminkan
                kesuburan tanah dan kesejahteraan yang diharapkan dapat terus
                dirasakan oleh seluruh warga dari generasi ke generasi.
              </p>

            </div>

            <div
              style={{
                marginTop: "40px",
                display: "flex",
                gap: "32px",
                borderTop: "1px solid var(--border)",
                paddingTop: "40px",
              }}
            >
              <div>
                <h4 style={{ fontSize: "2rem", marginBottom: "4px" }}>
                  96 thn
                </h4>
                <p
                  style={{
                    fontSize: "0.85rem",
                    color: "var(--text-muted)",
                    textTransform: "uppercase",
                    letterSpacing: "0.05em",
                    fontWeight: 600,
                  }}
                >
                  Usia Desa
                </p>
              </div>
              <div>
                <h4 style={{ fontSize: "2rem", marginBottom: "4px" }}>12</h4>
                <p
                  style={{
                    fontSize: "0.85rem",
                    color: "var(--text-muted)",
                    textTransform: "uppercase",
                    letterSpacing: "0.05em",
                    fontWeight: 600,
                  }}
                >
                  Penghargaan Nasional
                </p>
              </div>
              <div>
                <h4 style={{ fontSize: "2rem", marginBottom: "4px" }}>5</h4>
                <p
                  style={{
                    fontSize: "0.85rem",
                    color: "var(--text-muted)",
                    textTransform: "uppercase",
                    letterSpacing: "0.05em",
                    fontWeight: 600,
                  }}
                >
                  Penerus Kepemimpinan
                </p>
              </div>
            </div>
          </div>

          <div style={{ flex: 1, position: "relative" }}>
            <div
              style={{
                borderRadius: "var(--radius-lg)",
                overflow: "hidden",
                position: "relative",
                boxShadow: "var(--shadow-xl)",
              }}
            >
              <img
                src="https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&q=80&w=800"
                alt="Village Landscape"
                style={{ width: "100%", height: "450px", objectFit: "cover" }}
              />
              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  background:
                    "linear-gradient(to top, rgba(0,0,0,0.4), transparent)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <button
                  style={{
                    background: "rgba(255,255,255,0.2)",
                    backdropFilter: "blur(4px)",
                    border: "none",
                    color: "#fff",
                    display: "flex",
                    alignItems: "center",
                    gap: "10px",
                    padding: "16px 24px",
                    borderRadius: "1.5rem",
                    cursor: "pointer",
                    fontSize: "1.1rem",
                    fontWeight: 600,
                  }}
                >
                  <PlayCircle /> Putar Video Profil
                </button>
              </div>
            </div>
            <div
              style={{
                position: "absolute",
                bottom: "-30px",
                right: "-30px",
                background: "var(--primary)",
                color: "#fff",
                padding: "24px",
                borderRadius: "20px",
                display: "flex",
                gap: "12px",
                alignItems: "center",
                boxShadow: "var(--shadow-lg)",
              }}
            >
              <Award size={32} />
              <div>
                <div style={{ fontWeight: 800, fontSize: "1.1rem" }}>
                  Award Winner
                </div>
                <div style={{ fontSize: "0.85rem", opacity: 0.8 }}>
                  Best Digital Village 2023
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <style>{`
        @media (max-width: 868px) {
          section { flex-direction: column !important; }
        }
      `}</style>
    </div>
  );
}
