"use client";
import { useState, useEffect } from "react";
import Link from "next/link";

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
      style={{
        background: scrolled ? "rgba(250,246,239,0.97)" : "transparent",
        backdropFilter: scrolled ? "blur(10px)" : "none",
        borderBottom: scrolled ? "1px solid #E4E0D8" : "none",
        padding: "0 5%",
        height: "64px",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
        <div style={{ width: 32, height: 32, background: "var(--selva)", borderRadius: "50% 50% 50% 0", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 15 }}>🌿</div>
        <div>
          <div style={{ fontFamily: "var(--font-fraunces), serif", fontSize: 15, fontWeight: 600, color: "var(--selva)", lineHeight: 1.1 }}>Colombia Impresionante Studio</div>
          <div style={{ fontSize: 10, color: "var(--gris)", fontWeight: 300 }}>Presencia digital para negocios colombianos</div>
        </div>
      </div>
      <div style={{ display: "flex", alignItems: "center", gap: 28 }} className="hidden md:flex">
        {["Casos de éxito", "Servicios", "Paquetes"].map((item, i) => (
          <a key={i} href={`#${item === "Casos de éxito" ? "casos" : item === "Servicios" ? "servicios" : "paquetes"}`}
            style={{ fontSize: 13, color: "var(--gris)", textDecoration: "none", transition: "color .2s" }}
            onMouseEnter={e => (e.currentTarget.style.color = "var(--selva)")}
            onMouseLeave={e => (e.currentTarget.style.color = "var(--gris)")}
          >{item}</a>
        ))}
        <a href="#contacto"
          style={{ background: "var(--selva)", color: "#fff", padding: "9px 20px", borderRadius: 6, fontSize: 13, fontWeight: 500, textDecoration: "none" }}>
          Hablemos
        </a>
      </div>
    </nav>
  );
}
