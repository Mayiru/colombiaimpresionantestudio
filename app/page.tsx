"use client";
import Nav from "./components/Nav";
import CasosSection from "./components/CasosSection";
import PaquetesSection from "./components/PaquetesSection";

const WA_NUM = "573000000000"; // ← CAMBIAR

const servicios = [
  { ico: "🌱", nombre: "Presencia digital desde cero", desc: "Para negocios que no tienen redes ni web. Los ponemos en el mapa digital completo en 2 semanas.", items: ["Creación de perfiles TikTok e Instagram", "Identidad visual y voz de marca", "Sitio web profesional incluido", "4 semanas de contenido"] },
  { ico: "📱", nombre: "Gestión de redes sociales", desc: "Publicación diaria en TikTok e Instagram. Tú te dedicas al negocio, nosotros a que el mundo lo descubra.", items: ["Estrategia de contenido mensual", "Publicación diaria en 2 plataformas", "Historias, reels y carruseles", "Reporte mensual de métricas"] },
  { ico: "🎬", nombre: "Producción de contenido", desc: "Videos verticales editados que generan vistas reales. Sin pauta, sin trucos.", items: ["Guión y concepto creativo", "Edición profesional formato 9:16", "Hashtags y optimización", "Visitas presenciales para fotografía"] },
  { ico: "🌐", nombre: "Sitio web profesional", desc: "Una página que representa tu negocio y convierte visitantes en clientes. Lista en 10 días.", items: ["Diseño a medida, mobile-first", "Hasta 6 páginas + formulario", "SEO básico desde el inicio", "Capacitación incluida"] },
];

const pasos = [
  { n: "1", title: "Hablamos 30 min", desc: "Me cuentas tu negocio y tus objetivos. Sin costo, sin compromiso." },
  { n: "2", title: "Propuesta en 48h", desc: "Te envío un plan concreto con ejemplos de contenido para tu negocio." },
  { n: "3", title: "Arrancamos", desc: "En menos de una semana tu cuenta tiene contenido nuevo y activo." },
  { n: "4", title: "Resultados cada mes", desc: "Reporte claro. Si algo no funciona, lo ajustamos juntos." },
];

export default function Home() {
  return (
    <>
      <Nav />

      {/* HERO */}
      <section style={{ minHeight: "100vh", display: "grid", gridTemplateColumns: "1fr 1fr", alignItems: "center", padding: "80px 5% 60px", gap: 60 }}
        className="hero-grid">
        <div>
          <div style={{ display: "inline-flex", alignItems: "center", gap: 6, background: "#C8DDD0", color: "var(--selva)", fontSize: 11, fontWeight: 500, padding: "5px 12px", borderRadius: 20, marginBottom: 20, letterSpacing: ".06em", textTransform: "uppercase" }}>
            🌿 Especialistas en turismo y negocios locales
          </div>
          <h1 style={{ fontFamily: "var(--font-fraunces), serif", fontSize: "clamp(38px,5vw,62px)", fontWeight: 700, color: "var(--tierra)", lineHeight: 1.08, letterSpacing: "-1.5px", marginBottom: 20 }}>
            Tu negocio merece<br />ser <em style={{ fontStyle: "italic", color: "var(--musgo)" }}>visto</em><br />en Colombia
          </h1>
          <p style={{ fontSize: 17, color: "var(--gris)", lineHeight: 1.7, marginBottom: 32, maxWidth: 440, fontWeight: 300 }}>
            Creamos contenido que conecta de verdad con viajeros y locales. Sin pauta, sin robots — solo estrategia honesta y resultados que se miden.
          </p>
          <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
            <a href="#casos" style={{ background: "var(--selva)", color: "#fff", padding: "14px 26px", borderRadius: 8, fontSize: 14, fontWeight: 500, textDecoration: "none" }}>Ver qué hemos logrado</a>
            <a href="#paquetes" style={{ background: "transparent", color: "var(--selva)", padding: "14px 26px", borderRadius: 8, border: "1.5px solid var(--selva)", fontSize: 14, textDecoration: "none" }}>Ver paquetes</a>
          </div>
        </div>

        <div style={{ position: "relative" }}>
          <div style={{ position: "relative" }}>
            <div style={{ position: "absolute", top: -16, right: 20, background: "var(--dorado)", color: "#fff", fontSize: 11, fontWeight: 500, padding: "5px 12px", borderRadius: 20, zIndex: 2 }}>100% contenido orgánico</div>
            <div style={{ background: "var(--selva)", borderRadius: 20, padding: 32, color: "#fff", marginBottom: 12, position: "relative", overflow: "hidden" }}>
              <div style={{ position: "absolute", top: -40, right: -40, width: 120, height: 120, background: "rgba(255,255,255,.05)", borderRadius: "50%" }} />
              <div style={{ fontSize: 11, color: "rgba(255,255,255,.6)", textTransform: "uppercase", letterSpacing: ".08em", marginBottom: 8 }}>Mayor video publicado</div>
              <div style={{ fontFamily: "var(--font-fraunces), serif", fontSize: 52, fontWeight: 700, color: "var(--dorado-claro)", lineHeight: 1 }}>+600K</div>
              <div style={{ fontSize: 14, color: "rgba(255,255,255,.8)", marginTop: 6 }}>Vistas orgánicas · Mirador Ruta 45 · Sin un peso en pauta</div>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
              {[
                { n: "4", l: "Marcas activas gestionadas" },
                { n: "3+", l: "Años creando contenido colombiano" },
                { n: "+7K", l: "Nuevos seguidores para clientes" },
                { n: "$0", l: "En pauta para los resultados de abajo" },
              ].map((s, i) => (
                <div key={i} style={{ background: "#fff", borderRadius: 14, padding: 18, border: "1px solid #E4E0D8" }}>
                  <div style={{ fontFamily: "var(--font-fraunces), serif", fontSize: 26, fontWeight: 700, color: "var(--selva)", lineHeight: 1, marginBottom: 4 }}>{s.n}</div>
                  <div style={{ fontSize: 12, color: "var(--gris)" }}>{s.l}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* FRANJA */}
      <div style={{ background: "var(--tierra)", padding: "18px 0", overflow: "hidden" }}>
        <div className="franja-scroll">
          {["TikTok e Instagram", "Contenido orgánico", "Turismo colombiano", "Presencia digital desde cero", "Videos que conectan", "Resultados medibles", "Sitios web profesionales", "Sin lenguaje de agencia",
            "TikTok e Instagram", "Contenido orgánico", "Turismo colombiano", "Presencia digital desde cero", "Videos que conectan", "Resultados medibles", "Sitios web profesionales", "Sin lenguaje de agencia"
          ].map((item, i) => (
            <span key={i} style={{ display: "inline-flex", alignItems: "center", gap: 10, whiteSpace: "nowrap", color: "rgba(255,255,255,.7)", fontSize: 13, marginRight: 60 }}>
              <span style={{ width: 5, height: 5, background: "var(--dorado)", borderRadius: "50%", display: "inline-block" }} />
              {item}
            </span>
          ))}
        </div>
      </div>

      {/* SOBRE MÍ */}
      <section style={{ padding: "90px 5%", background: "#fff", display: "grid", gridTemplateColumns: "1fr 1fr", gap: 70, alignItems: "center" }} className="sobre-grid">
        <div style={{ position: "relative" }}>
          <div style={{ background: "var(--selva)", borderRadius: 20, aspectRatio: "4/5", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 80, position: "relative", overflow: "hidden" }}>
            🌿
            <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, height: "50%", background: "linear-gradient(to top, rgba(28,61,42,.8), transparent)" }} />
          </div>
          <div style={{ position: "absolute", bottom: 20, left: "50%", transform: "translateX(-50%)", background: "#fff", borderRadius: 12, padding: "12px 20px", textAlign: "center", boxShadow: "0 8px 24px rgba(0,0,0,.15)", whiteSpace: "nowrap" }}>
            <div style={{ fontFamily: "var(--font-fraunces), serif", fontSize: 22, fontWeight: 700, color: "var(--selva)" }}>+600K</div>
            <div style={{ fontSize: 11, color: "var(--gris)", marginTop: 2 }}>vistas · un solo video</div>
          </div>
        </div>
        <div>
          <p style={{ fontSize: 11, fontWeight: 500, color: "var(--musgo)", textTransform: "uppercase", letterSpacing: ".1em", marginBottom: 10 }}>Quién está detrás</p>
          <h2 style={{ fontFamily: "var(--font-fraunces), serif", fontSize: "clamp(26px,3.5vw,40px)", fontWeight: 700, color: "var(--tierra)", lineHeight: 1.15, marginBottom: 14 }}>
            No soy una agencia.<br />Soy una colombiana<br />que ama este país.
          </h2>
          <p style={{ fontSize: 15, color: "var(--gris)", lineHeight: 1.7, fontWeight: 300, marginBottom: 24 }}>
            Soy Mai, creadora de @colombia_impresionante y gestora de contenido especializada en turismo y negocios locales. Conozco Colombia desde adentro — sus miradores, sus fincas, sus restaurantes y la gente que los sostiene. Por eso el contenido que creo conecta de verdad.
          </p>
          <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
            {[
              { ico: "🎯", t: "Sin promesas vacías", d: "Te muestro resultados reales de clientes reales antes de que tomes cualquier decisión." },
              { ico: "🤝", t: "Trabajo contigo, no para ti", d: "Tú conoces tu negocio mejor que nadie. Yo lo hago visible para que más personas lo descubran." },
              { ico: "📊", t: "Métricas reales cada mes", d: "Sabrás exactamente qué funcionó, cuántos seguidores ganaste y qué mejorar." },
            ].map((v, i) => (
              <div key={i} style={{ display: "flex", gap: 12, alignItems: "flex-start" }}>
                <div style={{ width: 36, height: 36, background: "#C8DDD0", borderRadius: 8, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 16, flexShrink: 0 }}>{v.ico}</div>
                <div>
                  <div style={{ fontSize: 14, fontWeight: 500, color: "var(--tierra)", marginBottom: 2 }}>{v.t}</div>
                  <div style={{ fontSize: 13, color: "var(--gris)", lineHeight: 1.5 }}>{v.d}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CasosSection />

      {/* SERVICIOS */}
      <section id="servicios" style={{ padding: "90px 5%", background: "#fff" }}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 60, marginBottom: 48 }} className="servicios-intro-grid">
          <div>
            <p style={{ fontSize: 11, fontWeight: 500, color: "var(--musgo)", textTransform: "uppercase", letterSpacing: ".1em", marginBottom: 10 }}>Lo que hacemos</p>
            <h2 style={{ fontFamily: "var(--font-fraunces), serif", fontSize: "clamp(28px,4vw,44px)", fontWeight: 700, color: "var(--tierra)", lineHeight: 1.15 }}>Servicios para negocios colombianos</h2>
          </div>
          <div style={{ display: "flex", alignItems: "center" }}>
            <p style={{ fontSize: 15, color: "var(--gris)", lineHeight: 1.7, fontWeight: 300 }}>Muchos clientes no tenían ni redes cuando empezamos. Hoy tienen miles de seguidores y clientes que llegan gracias al contenido. Empezamos desde donde estés.</p>
          </div>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: 16 }}>
          {servicios.map((s, i) => (
            <div key={i} style={{ border: "1.5px solid #E4E0D8", borderRadius: 14, padding: "24px 20px", transition: "all .2s" }}
              onMouseEnter={e => { (e.currentTarget as HTMLElement).style.borderColor = "var(--hoja)"; (e.currentTarget as HTMLElement).style.background = "#F2F0EC"; }}
              onMouseLeave={e => { (e.currentTarget as HTMLElement).style.borderColor = "#E4E0D8"; (e.currentTarget as HTMLElement).style.background = ""; }}>
              <div style={{ fontSize: 28, marginBottom: 14 }}>{s.ico}</div>
              <div style={{ fontSize: 15, fontWeight: 500, color: "var(--tierra)", marginBottom: 6 }}>{s.nombre}</div>
              <div style={{ fontSize: 13, color: "var(--gris)", lineHeight: 1.6, marginBottom: 14 }}>{s.desc}</div>
              <div style={{ display: "flex", flexDirection: "column", gap: 5 }}>
                {s.items.map((item, j) => (
                  <div key={j} style={{ fontSize: 12, color: "var(--texto)", display: "flex", gap: 7, alignItems: "flex-start", lineHeight: 1.5 }}>
                    <span style={{ color: "var(--hoja)", flexShrink: 0, fontSize: 11, marginTop: 2 }}>→</span> {item}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      <PaquetesSection />

      {/* PROCESO */}
      <section style={{ padding: "90px 5%", background: "var(--selva)" }}>
        <p style={{ fontSize: 11, fontWeight: 500, color: "var(--dorado-claro)", textTransform: "uppercase", letterSpacing: ".1em", marginBottom: 10 }}>Cómo trabajamos</p>
        <h2 style={{ fontFamily: "var(--font-fraunces), serif", fontSize: "clamp(28px,4vw,44px)", fontWeight: 700, color: "#fff", lineHeight: 1.15, marginBottom: 14 }}>Simple, directo<br />y sin rodeos</h2>
        <p style={{ fontSize: 16, color: "rgba(255,255,255,.65)", lineHeight: 1.7, fontWeight: 300, maxWidth: 520, marginBottom: 48 }}>Nada de reuniones interminables. En menos de una semana tu negocio ya tiene presencia activa.</p>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))", gap: 0 }}>
          {pasos.map((p, i) => (
            <div key={i} style={{ textAlign: "center", padding: "0 16px" }}>
              <div style={{ width: 56, height: 56, borderRadius: "50%", background: "rgba(255,255,255,.1)", border: "1.5px solid rgba(255,255,255,.25)", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "var(--font-fraunces), serif", fontSize: 20, fontWeight: 700, color: "var(--dorado-claro)", margin: "0 auto 16px" }}>{p.n}</div>
              <div style={{ fontSize: 14, fontWeight: 500, color: "#fff", marginBottom: 6 }}>{p.title}</div>
              <div style={{ fontSize: 12, color: "rgba(255,255,255,.55)", lineHeight: 1.6 }}>{p.desc}</div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA FINAL */}
      <section id="contacto" style={{ padding: "90px 5%", background: "var(--crema)", textAlign: "center" }}>
        <div style={{ maxWidth: 640, margin: "0 auto" }}>
          <p style={{ fontSize: 11, fontWeight: 500, color: "var(--musgo)", textTransform: "uppercase", letterSpacing: ".1em", marginBottom: 10 }}>¿Listo para empezar?</p>
          <h2 style={{ fontFamily: "var(--font-fraunces), serif", fontSize: "clamp(28px,4vw,44px)", fontWeight: 700, color: "var(--tierra)", lineHeight: 1.15, marginBottom: 14 }}>Hablemos de tu negocio</h2>
          <p style={{ fontSize: 16, color: "var(--gris)", lineHeight: 1.7, fontWeight: 300, marginBottom: 36 }}>
            Primera consulta sin costo. Te respondo en menos de 24 horas y te digo honestamente si puedo ayudarte.
          </p>
          <div style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap" }}>
            <a href={`https://wa.me/${WA_NUM}?text=${encodeURIComponent("Hola Mai! Vi tu portafolio y me interesa hablar sobre mi negocio")}`} target="_blank"
              style={{ background: "#25D366", color: "#fff", padding: "14px 26px", borderRadius: 8, fontSize: 14, fontWeight: 600, textDecoration: "none", display: "inline-flex", alignItems: "center", gap: 8 }}>
              💬 Escribir por WhatsApp
            </a>
            <a href="https://instagram.com/colombia_impresionante" target="_blank"
              style={{ background: "transparent", color: "var(--selva)", padding: "14px 26px", borderRadius: 8, border: "1.5px solid var(--selva)", fontSize: 14, textDecoration: "none" }}>
              Ver @colombia_impresionante
            </a>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer style={{ background: "var(--tierra)", padding: "26px 5%", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 12 }}>
        <div style={{ fontFamily: "var(--font-fraunces), serif", color: "rgba(255,255,255,.7)", fontSize: 14 }}>Colombia Impresionante Studio</div>
        <div style={{ fontSize: 11, color: "rgba(255,255,255,.35)", fontStyle: "italic" }}>Contenido que enamora · Resultados que se ven · Bogotá, Colombia 🌿</div>
      </footer>
    </>
  );
}
