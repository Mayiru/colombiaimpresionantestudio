"use client";
import Image from "next/image";
import { casos } from "../data/casos";

export default function CasosSection() {
  return (
    <section id="casos" style={{ padding: "90px 5%", background: "#F2F0EC" }}>
      <p style={{ fontSize: 11, fontWeight: 500, color: "var(--musgo)", textTransform: "uppercase", letterSpacing: ".1em", marginBottom: 10 }}>Resultados reales</p>
      <h2 style={{ fontFamily: "var(--font-fraunces), serif", fontSize: "clamp(28px,4vw,44px)", fontWeight: 700, color: "var(--tierra)", lineHeight: 1.15, letterSpacing: "-.5px", marginBottom: 14 }}>
        Lo que hemos logrado<br />para negocios como el tuyo
      </h2>
      <p style={{ fontSize: 16, color: "var(--gris)", lineHeight: 1.7, fontWeight: 300, maxWidth: 520, marginBottom: 48 }}>
        Estos son los números de clientes reales. Sin pauta publicitaria, sin seguidores comprados, sin trucos.
      </p>

      {/* CARDS DE CASOS */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: 20, marginBottom: 40 }}>
        {casos.map((caso) => (
          <div key={caso.id} style={{ background: "#fff", borderRadius: 16, overflow: "hidden", border: "1px solid #E4E0D8", transition: "transform .2s, box-shadow .2s" }}
            onMouseEnter={e => { (e.currentTarget as HTMLElement).style.transform = "translateY(-4px)"; (e.currentTarget as HTMLElement).style.boxShadow = "0 12px 32px rgba(0,0,0,.08)"; }}
            onMouseLeave={e => { (e.currentTarget as HTMLElement).style.transform = ""; (e.currentTarget as HTMLElement).style.boxShadow = ""; }}>

            {/* Imagen o placeholder */}
            <div style={{ height: 180, background: caso.color, position: "relative", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 56 }}>
              <Image
                src={caso.imagen}
                alt={caso.nombre}
                fill
                style={{ objectFit: "cover", opacity: 0.6 }}
                onError={(e) => { (e.currentTarget as HTMLImageElement).style.display = "none"; }}
              />
              <span style={{ position: "relative", zIndex: 2 }}>{caso.emoji}</span>
              {caso.logo && (
                <div style={{ position: "absolute", bottom: 12, left: 12, zIndex: 3 }}>
                  <Image src={caso.logo} alt={`Logo ${caso.nombre}`} width={80} height={32} style={{ objectFit: "contain", filter: "brightness(0) invert(1)" }} />
                </div>
              )}
            </div>

            <div style={{ padding: "18px 22px 0" }}>
              <div style={{ fontSize: 15, fontWeight: 500, color: "var(--tierra)", marginBottom: 3 }}>{caso.nombre}</div>
              <div style={{ fontSize: 11, color: "var(--musgo)", fontWeight: 500, textTransform: "uppercase", letterSpacing: ".05em", marginBottom: 14 }}>{caso.tipo}</div>
            </div>

            <div style={{ padding: "0 22px 18px" }}>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8, marginBottom: 12 }}>
                {caso.metricas.map((m, i) => (
                  <div key={i} style={{ background: "#F2F0EC", borderRadius: 8, padding: "9px 11px" }}>
                    <div style={{ fontSize: 10, color: "var(--gris)", marginBottom: 3, textTransform: "uppercase", letterSpacing: ".05em" }}>{m.label}</div>
                    <div style={{ fontFamily: "var(--font-fraunces), serif", fontSize: 17, fontWeight: 600, color: "var(--selva)" }}>{m.valor}</div>
                  </div>
                ))}
              </div>
              <div style={{ background: "#C8DDD0", borderRadius: 8, padding: "9px 11px", fontSize: 12, color: "var(--selva)", fontWeight: 500, display: "flex", alignItems: "center", gap: 6 }}>
                <span style={{ color: "var(--dorado)", fontSize: 10 }}>✦</span> {caso.highlight}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* BLOQUE VIRAL */}
      <div style={{ background: "var(--tierra)", borderRadius: 20, padding: "48px 40px", display: "grid", gridTemplateColumns: "1fr 1fr", gap: 40, alignItems: "center" }}
        className="flex-col-on-mobile">
        <div>
          <p style={{ fontSize: 11, fontWeight: 500, color: "var(--dorado-claro)", textTransform: "uppercase", letterSpacing: ".1em", marginBottom: 10 }}>El momento que lo cambió todo</p>
          <h3 style={{ fontFamily: "var(--font-fraunces), serif", fontSize: "clamp(22px,3vw,34px)", fontWeight: 700, color: "#fff", lineHeight: 1.2, marginBottom: 12 }}>
            Un video. 600.000 personas. Cero pesos en pauta.
          </h3>
          <p style={{ fontSize: 14, color: "rgba(255,255,255,.65)", lineHeight: 1.7 }}>
            En @colombia_impresionante publiqué un video del Mirador Ruta 45 que se volvió viral. Ese video fue el inicio de la relación con Ruta 45 Tours — y es la prueba de que el contenido bien hecho es la mejor inversión para un negocio turístico.
          </p>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          {[
            { num: "+600K", label: "Vistas orgánicas · Video del Mirador Ruta 45" },
            { num: "+200K", label: "Vistas en otros videos de @colombia_impresionante" },
            { num: "$0", label: "Invertidos en publicidad para lograr todo esto" },
          ].map((s, i) => (
            <div key={i} style={{ background: "rgba(255,255,255,.06)", border: "1px solid rgba(255,255,255,.1)", borderRadius: 12, padding: "15px 18px", display: "flex", alignItems: "center", gap: 14 }}>
              <div style={{ fontFamily: "var(--font-fraunces), serif", fontSize: 26, fontWeight: 700, color: "var(--dorado-claro)", flexShrink: 0 }}>{s.num}</div>
              <div style={{ fontSize: 13, color: "rgba(255,255,255,.7)" }}>{s.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
