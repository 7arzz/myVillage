import { Search, Calendar, Tag, ChevronRight, XCircle } from "lucide-react";
import { villageData } from "../data/data.js";
import { useState, useMemo } from "react";
import { useSEO } from "../hooks/useSEO";

export default function Berita() {
  const { news } = villageData;
  useSEO(
    "Berita & Pengumuman",
    `Berita terkini, pengumuman, dan kegiatan Desa ${villageData.name}. Ikuti perkembangan program pertanian, infrastruktur, teknologi, dan pemberdayaan masyarakat.`,
  );
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("Semua");

  const filteredNews = useMemo(() => {
    return news.filter((item) => {
      const matchesSearch =
        item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.excerpt.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesCategory =
        selectedCategory === "Semua" || item.category === selectedCategory;
      return matchesSearch && matchesCategory;
    });
  }, [news, searchQuery, selectedCategory]);

  const categories = [
    "Semua",
    "Pertanian",
    "Infrastruktur",
    "Teknologi",
    "Pendidikan",
    "Kesehatan",
    "UMKM",
  ];

  return (
    <div style={{ paddingBottom: "100px" }}>
      <header style={{ marginBottom: "60px", textAlign: "center" }}>
        <div className="badge badge-primary" style={{ marginBottom: "16px" }}>
          Portal Berita
        </div>
        <h1>
          Warta <span className="text-gradient">{villageData.name}</span>
        </h1>

        <p
          style={{
            color: "var(--text-muted)",
            fontSize: "1.2rem",
            maxWidth: "600px",
            margin: "0 auto",
          }}
        >
          Informasi terkini mengenai kegiatan, program, dan perkembangan terbaru
          di desa kami.
        </p>
      </header>

      <section
        className="flex-responsive-large"
        style={{ gap: "40px", marginBottom: "80px", alignItems: "stretch" }}
      >
        <div style={{ flex: 2 }}>
          {/* Main Feed */}
          <div
            style={{ display: "grid", gridTemplateColumns: "1fr", gap: "32px" }}
          >
            {filteredNews.length > 0 ? (
              filteredNews.map((item, idx) =>
                idx === 0 &&
                selectedCategory === "Semua" &&
                searchQuery === "" ? (
                  <div
                    key={item.id}
                    className="glass-card main-article"
                    style={{
                      display: "flex",
                      overflow: "hidden",
                      flexDirection: "row",
                      height: "400px",
                    }}
                  >
                    <div
                      style={{ flex: 1, height: "100%", overflow: "hidden" }}
                    >
                      <img
                        src={item.image}
                        alt={item.title}
                        style={{
                          width: "100%",
                          height: "100%",
                          objectFit: "cover",
                        }}
                      />
                    </div>
                    <div
                      style={{
                        flex: 1,
                        padding: "40px",
                        display: "flex",
                        flexDirection: "column",
                      }}
                    >
                      <div
                        className="badge badge-primary"
                        style={{
                          alignSelf: "flex-start",
                          marginBottom: "20px",
                        }}
                      >
                        {item.category}
                      </div>
                      <h2
                        style={{
                          fontSize: "2.25rem",
                          lineHeight: "1.2",
                          marginBottom: "20px",
                        }}
                      >
                        {item.title}
                      </h2>
                      <p
                        style={{
                          color: "var(--text-muted)",
                          fontSize: "1.1rem",
                          marginBottom: "32px",
                          flex: 1,
                        }}
                      >
                        {item.excerpt}
                      </p>
                      <div
                        style={{
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "space-between",
                          borderTop: "1px solid var(--border)",
                          paddingTop: "24px",
                        }}
                      >
                        <div
                          style={{
                            display: "flex",
                            alignItems: "center",
                            gap: "10px",
                            color: "var(--text-muted)",
                            fontSize: "0.85rem",
                          }}
                        >
                          <Calendar size={14} />{" "}
                          {new Date(item.date).toLocaleDateString("id-ID", {
                            day: "numeric",
                            month: "long",
                            year: "numeric",
                          })}
                        </div>
                        <button
                          className="btn btn-primary"
                          style={{ padding: "8px 24px" }}
                        >
                          Baca Berita <ChevronRight size={16} />
                        </button>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div
                    key={item.id}
                    className="glass-card sub-article"
                    style={{
                      display: "flex",
                      overflow: "hidden",
                      flexDirection: "row",
                    }}
                  >
                    <div
                      style={{
                        width: "300px",
                        height: "220px",
                        overflow: "hidden",
                      }}
                    >
                      <img
                        src={item.image}
                        alt={item.title}
                        style={{
                          width: "100%",
                          height: "100%",
                          objectFit: "cover",
                        }}
                      />
                    </div>
                    <div
                      style={{
                        flex: 1,
                        padding: "32px",
                        display: "flex",
                        flexDirection: "column",
                      }}
                    >
                      <div
                        style={{
                          display: "flex",
                          alignItems: "center",
                          gap: "8px",
                          color: "var(--primary)",
                          fontSize: "0.85rem",
                          fontWeight: 700,
                          marginBottom: "12px",
                        }}
                      >
                        <Tag size={12} /> {item.category}
                      </div>
                      <h3 style={{ marginBottom: "12px" }}>{item.title}</h3>
                      <p
                        style={{
                          color: "var(--text-muted)",
                          fontSize: "0.95rem",
                          marginBottom: "24px",
                          flex: 1,
                        }}
                      >
                        {item.excerpt}
                      </p>
                      <div
                        style={{
                          display: "flex",
                          alignItems: "center",
                          gap: "16px",
                          color: "var(--text-muted)",
                          fontSize: "0.80rem",
                        }}
                      >
                        <Calendar size={14} />{" "}
                        {new Date(item.date).toLocaleDateString("id-ID", {
                          day: "numeric",
                          month: "long",
                          year: "numeric",
                        })}
                      </div>
                    </div>
                  </div>
                ),
              )
            ) : (
              <div
                className="glass-card"
                style={{
                  padding: "80px 24px",
                  textAlign: "center",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  gap: "16px",
                }}
              >
                <XCircle size={48} style={{ color: "var(--text-muted)" }} />
                <h3>Berita tidak ditemukan</h3>
                <p style={{ color: "var(--text-muted)" }}>
                  Coba gunakan kata kunci lain atau pilih kategori yang berbeda.
                </p>
                <button
                  className="btn btn-outline"
                  onClick={() => {
                    setSearchQuery("");
                    setSelectedCategory("Semua");
                  }}
                >
                  Reset Filter
                </button>
              </div>
            )}
          </div>
        </div>

        <div style={{ flex: 1 }}>
          {/* Sidebar */}
          <div
            className="glass-card"
            style={{ padding: "24px", marginBottom: "32px" }}
          >
            <div style={{ position: "relative" }}>
              <input
                type="text"
                placeholder="Cari berita..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                style={{
                  width: "100%",
                  padding: "12px 16px 12px 48px",
                  borderRadius: "10px",
                  border: "1px solid var(--border)",
                  fontSize: "0.9rem",
                }}
              />
              <Search
                size={18}
                style={{
                  position: "absolute",
                  left: "16px",
                  top: "50%",
                  transform: "translateY(-50%)",
                  color: "var(--text-muted)",
                }}
              />
            </div>
          </div>

          <div className="glass-card" style={{ padding: "32px" }}>
            <h3
              style={{
                fontSize: "1.25rem",
                borderBottom: "2px solid var(--primary)",
                alignSelf: "flex-start",
                paddingBottom: "8px",
                marginBottom: "24px",
              }}
            >
              Kategori Populer
            </h3>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "10px" }}>
              {categories.map((cat) => (
                <span
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  style={{
                    padding: "8px 16px",
                    background:
                      selectedCategory === cat
                        ? "var(--primary)"
                        : "var(--bg-page)",
                    color: selectedCategory === cat ? "white" : "inherit",
                    borderRadius: "var(--radius-sm)",
                    fontSize: "0.85rem",
                    fontWeight: 600,
                    border: "1px solid var(--border)",
                    cursor: "pointer",
                    transition: "all 0.2s",
                  }}
                >
                  {cat}
                </span>
              ))}
            </div>
          </div>

          <div
            className="glass-card"
            style={{
              padding: "32px",
              marginTop: "32px",
              background:
                "linear-gradient(135deg, var(--primary-glow), var(--bg-card))",
            }}
          >
            <h3 style={{ fontSize: "1.1rem" }}>Berlangganan Newsletter</h3>
            <p
              style={{
                fontSize: "0.85rem",
                color: "var(--text-muted)",
                margin: "12px 0 20px",
              }}
            >
              Dapatkan pembaruan berita desa langsung ke email Anda setiap
              minggu.
            </p>
            <input
              type="email"
              placeholder="Email Anda"
              style={{
                width: "100%",
                padding: "12px",
                borderRadius: "8px",
                border: "1px solid var(--border)",
                marginBottom: "12px",
              }}
            />
            <button
              className="btn btn-primary"
              style={{ width: "100%", padding: "10px" }}
            >
              Langganan
            </button>
          </div>
        </div>
      </section>

      <style>{`
        @media (max-width: 1024px) {
          .flex-responsive-large { flex-direction: column !important; }
          .main-article { flex-direction: column !important; height: auto !important; }
          .sub-article { flex-direction: column !important; height: auto !important; }
          .sub-article > div:first-child { width: 100% !important; height: 250px !important; }
        }
        @media (max-width: 768px) {
          .main-article h2 { font-size: 1.75rem !important; }
          .main-article p { font-size: 1rem !important; }
          .sub-article > div:first-child { height: 200px !important; }
        }
      `}</style>
    </div>
  );
}
