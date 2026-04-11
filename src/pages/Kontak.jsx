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
    <div style={{ paddingBottom: "100px" }}>
      <header style={{ marginBottom: "80px", textAlign: "center" }}>
        <div className="badge badge-primary" style={{ marginBottom: "16px" }}>
          Hubungi Kami
        </div>
        <h1>
          Layanan <span className="text-gradient">Aduan & Aspirasi</span>
        </h1>
        <p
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

      <section className="flex-responsive-large" style={{ gap: "64px", marginBottom: "80px", alignItems: "stretch" }}>
        <div style={{ flex: 1 }}>
          <h2 style={{ marginBottom: "32px" }}>
            Informasi <span className="text-gradient">Kontak</span>
          </h2>
          <div
            style={{ display: "grid", gridTemplateColumns: "1fr", gap: "24px" }}
          >
            {contactOptions.map((item, idx) => (
              <div
                key={idx}
                className="glass-card"
                style={{
                  padding: "24px",
                  display: "flex",
                  alignItems: "center",
                  gap: "24px",
                }}
              >
                <div
                  style={{
                    padding: "16px",
                    borderRadius: "16px",
                    background: "var(--bg-page)",
                    color: item.color,
                    border: `1px solid var(--border)`,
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
                  <p style={{ fontWeight: 700, fontSize: "1.05rem" }}>
                    {item.value}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div
            style={{
              marginTop: "48px",
              borderTop: "1px solid var(--border)",
              paddingTop: "48px",
            }}
          >
            <h3 style={{ fontSize: "1.25rem", marginBottom: "16px" }}>
              Ikuti Media Sosial Kami
            </h3>
            <div style={{ display: "flex", gap: "16px" }}>
              <button
                className="btn btn-outline"
                style={{
                  padding: "12px",
                  borderRadius: "12px",
                  background: "var(--bg-card)",
                }}
              >
                <Send size={20} />
              </button>
              <button
                className="btn btn-outline"
                style={{
                  padding: "12px",
                  borderRadius: "12px",
                  background: "var(--bg-card)",
                }}
              >
                <Send size={20} />
              </button>
              <button
                className="btn btn-outline"
                style={{
                  padding: "12px",
                  borderRadius: "12px",
                  background: "var(--bg-card)",
                }}
              >
                <Send size={20} />
              </button>
              <button
                className="btn btn-outline"
                style={{
                  padding: "12px",
                  borderRadius: "12px",
                  background: "var(--bg-card)",
                }}
              >
                <Share2 size={20} />
              </button>
            </div>
          </div>
        </div>

        <div style={{ flex: 1.2 }}>
          <div
            className="glass-card"
            style={{
              padding: "48px",
              background:
                "linear-gradient(225deg, var(--bg-card), var(--primary-glow))",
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
                }}
              >
                <CheckCircle2 size={48} style={{ marginBottom: "16px" }} />
                <h3>Terima Kasih!</h3>
                <p style={{ marginTop: "8px" }}>
                  Pesan Anda telah disiapkan untuk dikirim ke email desa.
                  Silakan lanjutkan di aplikasi email Anda.
                </p>
                <button
                  className="btn btn-outline"
                  onClick={() => setIsSent(false)}
                  style={{
                    marginTop: "24px",
                    color: "#059669",
                    borderColor: "#059669",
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
                  <div
                    style={{
                      display: "flex",
                      flexDirection: "column",
                      gap: "8px",
                    }}
                  >
                    <label
                      style={{
                        fontSize: "0.85rem",
                        fontWeight: 700,
                        color: "white",
                      }}
                    >
                      Nama Lengkap
                    </label>
                    <input
                      required
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder={`${villageData.name} Residents`}
                      style={{
                        padding: "12px 16px",
                        borderRadius: "8px",
                        border: "1px solid var(--border)",
                        background: "var(--bg-page)",
                        color: "white",
                      }}
                    />
                  </div>
                  <div
                    style={{
                      display: "flex",
                      flexDirection: "column",
                      gap: "8px",
                    }}
                  >
                    <label
                      style={{
                        fontSize: "0.85rem",
                        fontWeight: 700,
                        color: "white",
                      }}
                    >
                      Email Aktif
                    </label>
                    <input
                      required
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder={`warga@${villageData.name.toLowerCase().replace(/\s/g, "")}.desa.id`}
                      style={{
                        padding: "12px 16px",
                        borderRadius: "8px",
                        border: "1px solid var(--border)",
                        background: "var(--bg-page)",
                        color: "white",
                      }}
                    />

                  </div>
                  <div
                    style={{
                      display: "flex",
                      flexDirection: "column",
                      gap: "8px",
                      gridColumn: "span 2",
                    }}
                  >
                    <label
                      style={{
                        fontSize: "0.85rem",
                        fontWeight: 700,
                        color: "white",
                      }}
                    >
                      Subjek Pesan
                    </label>
                    <input
                      required
                      type="text"
                      name="subject"
                      value={formData.subject}
                      onChange={handleChange}
                      placeholder="Keperluan Administrasi / Aduan Warga"
                      style={{
                        padding: "12px 16px",
                        borderRadius: "8px",
                        border: "1px solid var(--border)",
                        background: "var(--bg-page)",
                        color: "white",
                      }}
                    />
                  </div>
                  <div
                    style={{
                      display: "flex",
                      flexDirection: "column",
                      gap: "8px",
                      gridColumn: "span 2",
                    }}
                  >
                    <label
                      style={{
                        fontSize: "0.85rem",
                        fontWeight: 700,
                        color: "white",
                      }}
                    >
                      Isi Pesan
                    </label>
                    <textarea
                      required
                      rows="5"
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="Tuliskan pesan lengkap Anda di sini..."
                      style={{
                        padding: "12px 16px",
                        borderRadius: "8px",
                        border: "1px solid var(--border)",
                        background: "var(--bg-page)",
                        resize: "none",
                        color: "white",
                      }}
                    ></textarea>
                  </div>
                  <div style={{ gridColumn: "span 2" }}>
                    <button
                      type="submit"
                      className="btn btn-primary"
                      style={{
                        width: "100%",
                        padding: "14px",
                        fontSize: "1.05rem",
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
        className="glass-card"
        style={{
          height: "450px",
          overflow: "hidden",
          borderRadius: "var(--radius-lg)",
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
        ></iframe>
      </section>

      <style>{`
        @media (max-width: 1024px) {
          .flex-responsive-large { flex-direction: column !important; }
          .contact-form { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </div>
  );
}
