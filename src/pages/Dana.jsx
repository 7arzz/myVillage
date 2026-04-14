import {
  DollarSign,
  PieChart,
  TrendingUp,
  Info,
  Download,
  ArrowUpRight,
} from "lucide-react";
import { villageData } from "../data/data.js";
import { motion } from "framer-motion";
import { useSEO } from "../hooks/useSEO";

export default function Dana() {
  const { budget } = villageData;
  useSEO(
    "Dana Desa",
    `Transparansi alokasi dan realisasi Dana Desa ${villageData.name} tahun ${budget.year}. Total anggaran ${budget.total} dengan tingkat serapan ${budget.absorptionRate}.`
  );

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.1 },
    },
  };

  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 },
  };

  return (
    <div style={{ paddingBottom: "100px" }}>
      <header style={{ marginBottom: "80px", textAlign: "center" }}>
        <span className="badge badge-primary" style={{ marginBottom: "20px" }}>
          Transparansi Tata Kelola
        </span>
        <h1 style={{ marginBottom: "12px" }}>
          Alokasi <span className="text-gradient">Dana Desa</span>
        </h1>
        <p
          style={{
            color: "var(--text-muted)",
            fontSize: "1.25rem",
            fontWeight: 600,
          }}
        >
          Periode Tahun Anggaran {budget.year}
        </p>
      </header>

      <motion.section
        variants={container}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
        className="grid-cols-3"
        style={{ marginBottom: "80px" }}
      >
        <motion.div
          variants={item}
          className="glass-card"
          style={{ padding: "40px 32px" }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "20px",
              marginBottom: "32px",
            }}
          >
            <div
              style={{
                background: "var(--primary-glow)",
                color: "var(--primary)",
                padding: "16px",
                borderRadius: "18px",
              }}
            >
              <DollarSign size={32} />
            </div>
            <div>
              <p
                style={{
                  color: "var(--text-dim)",
                  fontSize: "0.85rem",
                  fontWeight: 700,
                  textTransform: "uppercase",
                  letterSpacing: "0.05em",
                }}
              >
                Total Anggaran
              </p>
              <h2 style={{ fontSize: "2rem", margin: 0, fontWeight: 800 }}>
                {budget.total}
              </h2>
            </div>
          </div>
          <div
            style={{
              fontSize: "0.9rem",
              color: "var(--secondary)",
              fontWeight: 700,
              display: "flex",
              alignItems: "center",
              gap: "6px",
              background: "rgba(16, 185, 129, 0.08)",
              padding: "10px 16px",
              borderRadius: "12px",
              width: "fit-content",
            }}
          >
            <TrendingUp size={16} /> {budget.persentaseTahunLalu} dari{" "}
            {budget.TahunPembanding}
          </div>
        </motion.div>

        <motion.div
          variants={item}
          className="glass-card"
          style={{ padding: "40px 32px" }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "20px",
              marginBottom: "32px",
            }}
          >
            <div
              style={{
                background: "rgba(16, 185, 129, 0.1)",
                color: "var(--secondary)",
                padding: "16px",
                borderRadius: "18px",
              }}
            >
              <PieChart size={32} />
            </div>
            <div>
              <p
                style={{
                  color: "var(--text-dim)",
                  fontSize: "0.85rem",
                  fontWeight: 700,
                  textTransform: "uppercase",
                  letterSpacing: "0.05em",
                }}
              >
                Prioritas Utama
              </p>
              <h2 style={{ fontSize: "2rem", margin: 0, fontWeight: 800 }}>
                {budget.mainAllocation.category}
              </h2>
            </div>
          </div>
          <p
            style={{
              color: "var(--text-muted)",
              fontSize: "0.95rem",
              lineHeight: 1.5,
            }}
          >
            {budget.mainAllocation.description}
          </p>
        </motion.div>

        <motion.div
          variants={item}
          className="glass-card"
          style={{ padding: "40px 32px" }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "20px",
              marginBottom: "32px",
            }}
          >
            <div
              style={{
                background: "rgba(245, 158, 11, 0.1)",
                color: "var(--accent)",
                padding: "16px",
                borderRadius: "18px",
              }}
            >
              <Info size={32} />
            </div>
            <div>
              <p
                style={{
                  color: "var(--text-dim)",
                  fontSize: "0.85rem",
                  fontWeight: 700,
                  textTransform: "uppercase",
                  letterSpacing: "0.05em",
                }}
              >
                Tingkat Realisasi
              </p>
              <h2 style={{ fontSize: "2rem", margin: 0, fontWeight: 800 }}>
                {budget.absorptionRate}
              </h2>
            </div>
          </div>
          <div
            style={{
              width: "100%",
              height: "12px",
              background: "rgba(0,0,0,0.05)",
              borderRadius: "10px",
              overflow: "hidden",
            }}
          >
            <motion.div
              initial={{ width: 0 }}
              whileInView={{ width: budget.absorptionRate }}
              transition={{ duration: 1.5, ease: "easeOut" }}
              style={{
                height: "100%",
                background: "var(--accent)",
                borderRadius: "10px",
              }}
            />
          </div>
          <p
            style={{
              color: "var(--text-dim)",
              fontSize: "0.85rem",
              marginTop: "12px",
              textAlign: "right",
              fontWeight: 700,
            }}
          >
            Target Pencapaian Q4
          </p>
        </motion.div>
      </motion.section>

      <motion.section
        initial={{ opacity: 0, scale: 0.98 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        className="glass-card"
        style={{ overflow: "hidden" }}
      >
        <div
          className="flex-responsive"
          style={{
            padding: "32px 40px",
            borderBottom: "1px solid var(--border)",
            justifyContent: "space-between",
            gap: "24px",
            background: "rgba(0,0,0,0.01)",
          }}
        >
          <div>
            <h3 style={{ margin: "0 0 4px" }}>Matriks Penggunaan Dana</h3>
            <p
              style={{
                margin: 0,
                fontSize: "0.9rem",
                color: "var(--text-dim)",
              }}
            >
              Detail rincian alokasi anggaran belanja desa.
            </p>
          </div>
          <button
            className="btn btn-outline"
            style={{ fontSize: "0.9rem", height: "46px" }}
          >
            Unduh Laporan Siskeudes <Download size={18} />
          </button>
        </div>

        <div
          className="table-container"
          style={{ border: "none", borderRadius: 0 }}
        >
          <table>
            <thead>
              <tr>
                <th style={{ paddingLeft: "40px" }}>Kategori Belanja</th>
                <th>Pagu Anggaran</th>
                <th>Proporsi</th>
                <th style={{ paddingRight: "40px" }}>Status Progres</th>
              </tr>
            </thead>
            <tbody>
              {budget.allocation.map((item, idx) => (
                <tr key={idx} className="table-row">
                  <td style={{ paddingLeft: "40px" }}>
                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: "12px",
                      }}
                    >
                      <div
                        style={{
                          width: "8px",
                          height: "8px",
                          borderRadius: "50%",
                          background:
                            idx % 2 === 0
                              ? "var(--primary)"
                              : "var(--secondary)",
                        }}
                      />
                      <span
                        style={{ fontWeight: 700, color: "var(--text-main)" }}
                      >
                        {item.category}
                      </span>
                    </div>
                  </td>
                  <td style={{ fontSize: "1.05rem", fontWeight: 600 }}>
                    {item.amount}
                  </td>
                  <td>
                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: "16px",
                      }}
                    >
                      <span
                        style={{
                          fontWeight: 800,
                          width: "40px",
                          color: "var(--text-main)",
                        }}
                      >
                        {item.percent}%
                      </span>
                      <div
                        style={{
                          flex: 1,
                          height: "8px",
                          background: "rgba(0,0,0,0.05)",
                          borderRadius: "4px",
                          overflow: "hidden",
                          minWidth: "120px",
                        }}
                      >
                        <motion.div
                          initial={{ width: 0 }}
                          whileInView={{ width: `${item.percent}%` }}
                          transition={{ duration: 1, delay: idx * 0.1 }}
                          style={{
                            height: "100%",
                            background: "var(--primary)",
                            borderRadius: "4px",
                          }}
                        />
                      </div>
                    </div>
                  </td>
                  <td style={{ paddingRight: "40px" }}>
                    <span
                      className={`badge ${item.status === "Sedang Berjalan" ? "badge-primary" : "badge-secondary"}`}
                      style={{ padding: "8px 16px" }}
                    >
                      {item.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </motion.section>

      <div
        style={{
          marginTop: "48px",
          textAlign: "center",
          padding: "24px",
          background: "var(--bg-card)",
          borderRadius: "var(--radius-sm)",
          border: "1px solid var(--border)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          gap: "12px",
          color: "var(--text-muted)",
          fontSize: "0.95rem",
        }}
      >
        <Info size={18} className="text-gradient" />
        Data terverifikasi Siskeudes per tanggal {budget.lastUpdated}. Silakan
        hubungi sekretariat desa untuk auditing.
        <ArrowUpRight size={16} />
      </div>

      <style>{`
        .table-row:hover td {
          background: rgba(99, 102, 241, 0.03) !important;
        }
        @media (max-width: 1024px) {
          .glass-card { padding: 32px !important; }
        }
        @media (max-width: 768px) {
          th, td { padding-left: 20px !important; padding-right: 20px !important; }
          .flex-responsive { padding: 24px !important; }
        }
        @media (max-width: 480px) {
          .glass-card { padding: 24px !important; }
          header h1 { font-size: 2rem !important; }
        }
      `}</style>
    </div>
  );
}
