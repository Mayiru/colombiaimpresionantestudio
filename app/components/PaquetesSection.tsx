"use client";
import { useState } from "react";
import { paquetes, serviciosAMedida } from "../data/paquetes";

const WA_NUM = "573000000000"; // ← CAMBIAR POR NÚMERO REAL

export default function PaquetesSection() {
  const [seleccion, setSeleccion] = useState<string[]>([]);

  const toggleServicio = (id: string) => {
    setSeleccion((prev) => prev.includes(id) ? prev.filter((s) => s !== id) : [...prev, id]);
  };

  const enviarWA = () => {
    if (seleccion.length === 0) return;
    const labels = serviciosAMedida.filter((s) => seleccion.includes(s.id)).map((s) => s.label);
    const msg = encodeURIComponent(`Hola Mai! Me interesa armar un paquete a medida con: ${labels.join(", ")}. ¿Podemos hablar?`);
    window.open(`https://wa.me/${WA_NUM}?text=${msg}`, "_blank");
  };

  return (
    <section id="paquetes" style={{ padding: "90px 5%", background: "#F2F0EC" }}>
      <p style={{ fontSize: 11, fontWeight: 500, color: "var(--musgo)", textTransform: "uppercase", letterSpacing: ".1em", marginBottom: 10 }}>Inversión</p>
      <h2 style={{ fontFamily: "var(--font-fraunces), serif", fontSize: "clamp(28px,4vw,44px)", fontWeight: 700, color: "var(--tierra)", lineHeight: 1.15, marginBottom: 14 }}>
        Paquetes claros.<br />Sin sorpresas.
      </h2>
      <p style={{ fontSize: 16, color: "var(--gris)", lineHeight: 1.7, fontWeight: 300, maxWidth: 520, marginBottom: 14 }}>
        Desde $600K/mes para empezar a tener presencia. Escala cuando estés listo.
      </p>

      {/* NOTA */}
      <div style={{ background: "#C8DDD0", borderRadius: 10, padding: "13px 16px", fontSize: 13, color: "var(--selva)", marginBottom: 36, display: "flex", gap: 8 }}>
        <span>💡</span>
        <span>Sin contratos de permanencia el primer mes. Si no ves resultados, no seguimos — así de simple.</span>
      </div>

      {/* GRID PAQUETES */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: 16, marginBottom: 40 }}>
        {paquetes.map((p) => (
          <div key={p.id} style={{
            background: "#fff",
            borderRadius: 16,
            padding: "26px 22px",
            border: p.destacado ? "2px solid var(--selva)" : "1.5px solid #E4E0D8",
            position: "relative",
            boxShadow: p.destacado ? "0 0 0 1px var(--selva)" : "none",
          }}>
            {p.badge && (
              <div style={{ position: "absolute", top: -13, left: 20, background: "var(--dorado)", color: "#fff", fontSize: 10, fontWeight: 600, padding: "4px 12px", borderRadius: 20, textTransform: "uppercase", letterSpacing: ".06em" }}>
                {p.badge}
              </div>
            )}
            <div style={{ fontSize: 11, fontWeight: 500, color: "var(--gris)", textTransform: "uppercase", letterSpacing: ".06em", marginBottom: 5 }}>{p.nombre}</div>
            <div style={{ fontFamily: "var(--font-fraunces), serif", fontSize: 34, fontWeight: 700, color: "var(--tierra)", lineHeight: 1 }}>{p.precio}</div>
            <div style={{ fontSize: 11, color: "var(--gris)", marginBottom: 16, marginTop: 3 }}>{p.periodo}</div>
            <div style={{ display: "flex", flexDirection: "column", gap: 7, marginBottom: 20 }}>
              {p.features.map((f, i) => (
                <div key={i} style={{ fontSize: 12, color: "var(--tierra)", display: "flex", gap: 7, alignItems: "flex-start", lineHeight: 1.5 }}>
                  <span style={{ color: "var(--hoja)", fontWeight: 500, flexShrink: 0 }}>✓</span> {f}
                </div>
              ))}
            </div>
            <a
              href={`https://wa.me/${WA_NUM}?text=${encodeURIComponent(p.waMsg)}`}
              target="_blank"
              style={{
                display: "block", textAlign: "center",
                background: p.destacado ? "var(--dorado)" : "var(--selva)",
                color: "#fff", padding: "11px", borderRadius: 8,
                fontSize: 13, fontWeight: 500, textDecoration: "none",
              }}
            >
              Quiero este paquete
            </a>
          </div>
        ))}
      </div>

      {/* A MEDIDA */}
      <div style={{ background: "#fff", border: "2px dashed #C8DDD0", borderRadius: 20, padding: "36px 32px" }}>
        <h3 style={{ fontFamily: "var(--font-fraunces), serif", fontSize: 22, fontWeight: 700, color: "var(--tierra)", marginBottom: 8 }}>¿Prefieres armar tu propio paquete?</h3>
        <p style={{ fontSize: 14, color: "var(--gris)", marginBottom: 24, lineHeight: 1.6 }}>
          Selecciona los servicios que necesitas y te enviamos una propuesta en 24 horas. Sin compromiso.
        </p>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(180px, 1fr))", gap: 10, marginBottom: 24 }}>
          {serviciosAMedida.map((s) => (
            <div key={s.id}
              onClick={() => toggleServicio(s.id)}
              style={{
                border: seleccion.includes(s.id) ? "1.5px solid var(--selva)" : "1.5px solid #E4E0D8",
                background: seleccion.includes(s.id) ? "#C8DDD0" : "#fff",
                borderRadius: 10, padding: "11px 13px",
                cursor: "pointer", display: "flex", alignItems: "center", gap: 8,
                transition: "all .15s", userSelect: "none",
              }}>
              <span style={{ fontSize: 15 }}>{s.ico}</span>
              <span style={{ fontSize: 12, fontWeight: 500, color: "var(--tierra)" }}>{s.label}</span>
            </div>
          ))}
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 14, flexWrap: "wrap" }}>
          <button onClick={enviarWA} disabled={seleccion.length === 0}
            style={{
              background: seleccion.length > 0 ? "var(--selva)" : "#E4E0D8",
              color: seleccion.length > 0 ? "#fff" : "var(--gris)",
              padding: "12px 22px", borderRadius: 8, fontSize: 14, fontWeight: 500,
              border: "none", cursor: seleccion.length > 0 ? "pointer" : "not-allowed",
              transition: "all .2s",
            }}>
            Enviar mi selección por WhatsApp
          </button>
          <span style={{ fontSize: 12, color: "var(--gris)" }}>
            {seleccion.length === 0 ? "Selecciona al menos un servicio" : `${seleccion.length} servicio${seleccion.length > 1 ? "s" : ""} seleccionado${seleccion.length > 1 ? "s" : ""}`}
          </span>
        </div>
      </div>
    </section>
  );
}
