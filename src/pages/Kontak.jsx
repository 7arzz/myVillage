import {
  MapPin,
  Phone,
  Mail,
  Clock,
  Send,
  Share2,
  CheckCircle2,
} from "lucide-react";
import { villageData } from "../data/data.js";
import { useState } from "react";
import { useSEO } from "../hooks/useSEO";

export default function Kontak() {
  const { contacts } = villageData;
  useSEO(
    "Kontak Desa",
    `Hubungi Desa ${villageData.name}: ${contacts.address}. Telepon ${contacts.phone}, email ${contacts.email}. Jam pelayanan Senin–Jumat 08:00–16:00 WIB.`
  );
  const [isSent, setIsSent] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // Construct mailto link
    const mailtoLink = `mailto:${contacts.email}?subject=${encodeURIComponent(
      formData.subject || "Pesan dari Warga",
    )}&body=${encodeURIComponent(
      `Nama: ${formData.name}\nEmail: ${formData.email}\n\nPesan:\n${formData.message}`,
    )}`;

    window.location.href = mailtoLink;

    setIsSent(true);
    setTimeout(() => setIsSent(false), 5000);
    setFormData({ name: "", email: "", subject: "", message: "" });
  };

  const contactOptions = [
    {
      label: "Alamat Kantor Desa",
      value: contacts.address,
      icon: <MapPin size={24} />,
      color: "var(--primary)",
    },
    {
      label: "Nomor Telepon",
      value: contacts.phone,
      icon: <Phone size={24} />,
      color: "#10b981",
    },
    {
      label: "Alamat Email",
      value: contacts.email,
      icon: <Mail size={24} />,
      color: "#f59e0b",
    },
    {
      label: "Jam Operasional",
      value: "Senin - Jumat: 08:00 - 16:00",
      icon: <Clock size={24} />,
      color: "#ef4444",
    },
  ];

  return (
    <div className="container" style={{ paddingBottom: "100px", paddingTop: "20px" }}>
      <header style={{ marginBottom: "60px", textAlign: "center" }}>
        <div className="badge badge-primary" style={{ marginBottom: "16px" }}>
          Hubungi Kami
        </div>
        <h1>
          Layanan <span className="text-gradient">Aduan & Aspirasi</span>
        </h1>
        <p
          className="contact-subtitle"
          style={{
            color: "var(--text-muted)",
            fontSize: "1.2rem",
            maxWidth: "600px",
            margin: "0 auto",
          }}
        >
          Kami siap melayani kebutuhan informasi dan administrasi masyarakat
          dengan sepenuh hati.
        </p>
      </header>

      <section className="flex-responsive-large contact-main-section" style={{ gap: "64px", marginBottom: "80px", alignItems: "stretch" }}>
        <div style={{ flex: 1 }}>
          <h2 style={{ marginBottom: "32px" }}>
            Informasi <span className="text-gradient">Kontak</span>
          </h2>
          <div
            className="contact-grid"
            style={{ display: "grid", gridTemplateColumns: "1fr", gap: "24px" }}
          >
            {contactOptions.map((item, idx) => (
              <div
                key={idx}
                className="glass-card contact-info-card"
                style={{
                  padding: "24px",
                  display: "flex",
                  alignItems: "center",
                  gap: "24px",
                }}
              >
                <div
                  className="contact-icon-wrapper"
                  style={{
                    padding: "16px",
                    borderRadius: "16px",
                    background: "var(--bg-page)",
                    color: item.color,
                    border: `1px solid var(--border)`,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center"
                  }}
                >
                  {item.icon}
                </div>
                <div>
                  <h4
                    style={{
                      fontSize: "0.85rem",
                      color: "var(--text-muted)",
                      textTransform: "uppercase",
                      letterSpacing: "0.05em",
                      marginBottom: "4px",
                    }}
                  >
                    {item.label}
                  </h4>
                  <p style={{ fontWeight: 700, fontSize: "1.05rem", color: "var(--text-main)" }}>
                    {item.value}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div
            className="social-section"
            style={{
              marginTop: "48px",
              borderTop: "1px solid var(--border)",
              paddingTop: "48px",
            }}
          >
            <h3 style={{ fontSize: "1.25rem", marginBottom: "24px" }}>
              Ikuti Media Sosial Kami
            </h3>
            <div style={{ display: "flex", gap: "16px", flexWrap: "wrap" }}>
              <button
                className="btn btn-outline social-btn"
                aria-label="Facebook"
              >
                <Send size={20} />
              </button>
              <button
                className="btn btn-outline social-btn"
                aria-label="Instagram"
              >
                <Send size={20} />
              </button>
              <button
                className="btn btn-outline social-btn"
                aria-label="Twitter"
              >
                <Send size={20} />
              </button>
              <button
                className="btn btn-outline social-btn"
                aria-label="Share"
              >
                <Share2 size={20} />
              </button>
            </div>
          </div>
        </div>

        <div style={{ flex: 1.2 }}>
          <div
            className="glass-card contact-form-card"
            style={{
              padding: "48px",
              background:
                "linear-gradient(225deg, var(--bg-card), var(--primary-glow))",
              height: "100%"
            }}
          >
            {isSent ? (
              <div
                style={{
                  textAlign: "center",
                  padding: "40px",
                  background: "rgba(16, 185, 129, 0.1)",
                  borderRadius: "16px",
                  border: "1px solid rgba(16, 185, 129, 0.2)",
                  color: "#059669",
                  height: "100%",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "center",
                  alignItems: "center"
                }}
              >
                <CheckCircle2 size={64} style={{ marginBottom: "24px" }} />
                <h3 style={{ color: "#059669" }}>Terima Kasih!</h3>
                <p style={{ marginTop: "8px", color: "#065f46" }}>
                  Pesan Anda telah disiapkan untuk dikirim ke email desa.
                  Silakan lanjutkan di aplikasi email Anda.
                </p>
                <button
                  className="btn btn-outline"
                  onClick={() => setIsSent(false)}
                  style={{
                    marginTop: "32px",
                    color: "#059669",
                    borderColor: "#059669",
                    background: "white"
                  }}
                >
                  Kirim Pesan Lain
                </button>
              </div>
            ) : (
              <>
                <h2 style={{ marginBottom: "12px" }}>
                  Kirim <span className="text-gradient">Pesan</span>
                </h2>
                <p
                  style={{
                    color: "var(--text-muted)",
                    marginBottom: "32px",
                    fontSize: "0.95rem",
                  }}
                >
                  Silakan sampaikan pertanyaan, saran, atau aduan Anda secara
                  tertulis melalui formulir di bawah ini.
                </p>

                <form
                  className="contact-form"
                  onSubmit={handleSubmit}
                  style={{
                    display: "grid",
                    gridTemplateColumns: "1fr 1fr",
                    gap: "24px",
                  }}
                >
                  <div className="form-group">
                    <label>Nama Lengkap</label>
                    <input
                      required
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Masukkan nama Anda"
                    />
                  </div>
                  <div className="form-group">
                    <label>Email Aktif</label>
                    <input
                      required
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="email@contoh.com"
                    />
                  </div>
                  <div className="form-group full-width">
                    <label>Subjek Pesan</label>
                    <input
                      required
                      type="text"
                      name="subject"
                      value={formData.subject}
                      onChange={handleChange}
                      placeholder="Keperluan Administrasi / Aduan Warga"
                    />
                  </div>
                  <div className="form-group full-width">
                    <label>Isi Pesan</label>
                    <textarea
                      required
                      rows="5"
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="Tuliskan pesan lengkap Anda di sini..."
                      style={{ resize: "none" }}
                    ></textarea>
                  </div>
                  <div className="full-width">
                    <button
                      type="submit"
                      className="btn btn-primary"
                      style={{
                        width: "100%",
                        padding: "16px",
                        fontSize: "1.1rem",
                      }}
                    >
                      Kirim Pesan Sekarang <Send size={18} />
                    </button>
                  </div>
                </form>
              </>
            )}
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section
        className="glass-card map-container"
        style={{
          height: "450px",
          overflow: "hidden",
          borderRadius: "var(--radius-lg)",
          marginTop: "40px"
        }}
      >
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d31610.158571434913!2d107.6191!3d-6.9175!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e68e6398252477f%3A0x1460711aa4817454!2sBandung%2C%20Bandung%20City%2C%20West%20Java!5e0!3m2!1sen!2sid!4v1712217600000!5m2!1sen!2sid"
          width="100%"
          height="100%"
          style={{ border: 0 }}
          allowFullScreen={true}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          title="Lokasi Kantor Desa"
        ></iframe>
      </section>

      <style>{`
        .form-group {
          display: flex;
          flex-direction: column;
          gap: 8px;
        }
        .form-group label {
          font-size: 0.85rem;
          font-weight: 700;
          color: var(--text-main);
        }
        .full-width {
          grid-column: span 2;
        }
        .social-btn {
          padding: 12px;
          border-radius: 12px;
          background: var(--bg-card);
        }

        @media (max-width: 1024px) {
          .flex-responsive-large { 
            flex-direction: column !important; 
            gap: 48px !important;
          }
          .contact-form { grid-template-columns: 1fr !important; }
          .full-width { grid-column: span 1; }
          .contact-form-card { padding: 32px !important; }
        }

        @media (max-width: 768px) {
          .container { paddingTop: 100px !important; }
          header h1 { font-size: 2.25rem !important; }
          .contact-subtitle { font-size: 1rem !important; }
          .contact-info-card { 
            padding: 16px !important; 
            gap: 16px !important;
          }
          .contact-icon-wrapper { padding: 12px !important; }
          .contact-icon-wrapper svg { width: 20px; height: 20px; }
          .contact-form-card { padding: 24px !important; }
          .map-container { height: 300px !important; }
        }
      `}</style>
    </div>
  );
}
