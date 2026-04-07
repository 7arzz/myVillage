import { motion } from "framer-motion";

export default function Card({
  children,
  className = "",
  delay = 0,
  style = {},
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay, ease: "easeOut" }}
      className={`glass-card ${className}`}
      style={{
        padding: "32px",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        ...style,
      }}
    >
      {children}
    </motion.div>
  );
}

export function CardHeader({
  title,
  subtitle,
  icon: Icon,
  color = "var(--primary)",
}) {
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: "20px",
        marginBottom: "24px",
      }}
    >
      {Icon && (
        <div
          style={{
            padding: "14px",
            background: "var(--bg-page)",
            color: color,
            borderRadius: "16px",
            border: "1px solid var(--border)",
            boxShadow: "var(--shadow-sm)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <Icon size={28} />
        </div>
      )}
      <div>
        <h3 style={{ margin: 0, fontSize: "1.4rem", fontWeight: 800 }}>
          {title}
        </h3>
        {subtitle && (
          <p
            style={{
              fontSize: "0.9rem",
              color: "var(--text-dim)",
              margin: "4px 0 0",
              fontWeight: 600,
              textTransform: "uppercase",
              letterSpacing: "0.05em",
            }}
          >
            {subtitle}
          </p>
        )}
      </div>
    </div>
  );
}
