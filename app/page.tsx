"use client";
import { useEffect, useState, useRef, useCallback } from "react";
import Image from "next/image";

function AutoVideo({ src, style, className }: { src: string; style?: React.CSSProperties; className?: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    v.setAttribute("playsinline", "");
    v.setAttribute("webkit-playsinline", "");
    v.muted = true;
    v.play().catch(() => { });
  }, []);
  return (
    <video ref={ref} autoPlay muted loop playsInline preload="metadata" style={style} className={className}>
      <source src={src} type="video/mp4" />
    </video>
  );
}

const PHONE = "0388916380";
const PD = "0388 916 380";
const ZALO = `https://zalo.me/${PHONE}`;
const C1 = "#EE4D2D";
const C2 = "#F97316";
const CG = `linear-gradient(135deg, ${C1}, ${C2})`;
const CS = (a: number) => `rgba(238,77,45,${a})`;

function Particles() {
  const [dots, setDots] = useState<{ l: number; t: number; w: number; a: number; d: number; o: number }[]>([]);
  useEffect(() => {
    setDots(Array.from({ length: 20 }).map(() => ({ l: Math.random() * 100, t: 60 + Math.random() * 40, w: Math.random() * 4 + 2, a: 3 + Math.random() * 4, d: Math.random() * 5, o: 0.6 + Math.random() * 0.4 })));
  }, []);
  if (!dots.length) return null;
  return <div style={{ position: "absolute", inset: 0, overflow: "hidden", pointerEvents: "none" }}>
    {dots.map((p, i) => (
      <div key={i} style={{ position: "absolute", left: `${p.l}%`, top: `${p.t}%`, width: p.w, height: p.w, borderRadius: "50%", background: CS(p.o), animation: `particle ${p.a}s ease-in-out ${p.d}s infinite`, filter: "blur(0.5px)" }} />
    ))}
  </div>;
}

function Counter({ end, suffix = "" }: { end: number; suffix?: string }) {
  const [val, setVal] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) {
        let s = 0; const dur = 2000; const step = dur / end;
        const t = setInterval(() => { s++; setVal(s); if (s >= end) clearInterval(t); }, step);
        obs.disconnect();
      }
    }, { threshold: 0.5 });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, [end]);
  return <span ref={ref}>{val}{suffix}</span>;
}

export default function Home() {
  const [scrolled, setScrolled] = useState(false);
  const [menu, setMenu] = useState(false);
  const [typed, setTyped] = useState("");
  const slogans = [
    "Bao xe – Giá hợp lý – Đón tận nơi",
    "Xe VinFast đời mới – Sạch sẽ – Êm ái",
    "Chạy hàng ngày – Đúng giờ – An toàn",
    "Đón tận nhà – Trả tận nơi",
    "5+ năm kinh nghiệm – 10.000+ khách hàng",
    "Ninh Giang – Hải Phòng & các tỉnh lân cận",
    "Bạn gọi – Tôi có mặt – Ở đâu cũng chạy",
  ];

  useEffect(() => {
    let sloganIdx = 0;
    let charIdx = 0;
    let isDeleting = false;
    let timeout: NodeJS.Timeout;

    const tick = () => {
      const current = slogans[sloganIdx];
      if (!isDeleting) {
        // Typing
        setTyped(current.slice(0, charIdx + 1));
        charIdx++;
        if (charIdx >= current.length) {
          // Pause before deleting
          isDeleting = true;
          timeout = setTimeout(tick, 2000);
          return;
        }
        timeout = setTimeout(tick, 70);
      } else {
        // Deleting
        setTyped(current.slice(0, charIdx));
        charIdx--;
        if (charIdx < 0) {
          isDeleting = false;
          charIdx = 0;
          sloganIdx = (sloganIdx + 1) % slogans.length;
          timeout = setTimeout(tick, 400);
          return;
        }
        timeout = setTimeout(tick, 35);
      }
    };

    timeout = setTimeout(tick, 500);
    return () => clearTimeout(timeout);
  }, []);

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", fn);
    return () => window.removeEventListener("scroll", fn);
  }, []);

  useEffect(() => {
    const getInitial = (dir: string) => {
      switch (dir) {
        case "left": return { opacity: "0", transform: "translateX(-60px)" };
        case "right": return { opacity: "0", transform: "translateX(60px)" };
        case "scale": return { opacity: "0", transform: "scale(0.85)" };
        case "zoom": return { opacity: "0", transform: "scale(0.7) translateY(30px)" };
        default: return { opacity: "0", transform: "translateY(50px)" };
      }
    };
    const obs = new IntersectionObserver((es) => es.forEach(e => {
      if (e.isIntersecting) {
        const el = e.target as HTMLElement;
        el.style.opacity = "1";
        el.style.transform = "translateY(0) translateX(0) scale(1)";
        // Stagger children
        const children = el.querySelectorAll("[data-reveal-child]");
        children.forEach((child, idx) => {
          const c = child as HTMLElement;
          setTimeout(() => {
            c.style.opacity = "1";
            c.style.transform = "translateY(0) translateX(0) scale(1)";
          }, idx * 120);
        });
        obs.unobserve(e.target);
      }
    }), { threshold: 0.08 });
    document.querySelectorAll("[data-reveal]").forEach(el => {
      const dir = (el as HTMLElement).getAttribute("data-reveal") || "up";
      const init = getInitial(dir);
      (el as HTMLElement).style.opacity = init.opacity;
      (el as HTMLElement).style.transform = init.transform;
      (el as HTMLElement).style.transition = "all 0.8s cubic-bezier(0.16, 1, 0.3, 1)";
      // Init children
      el.querySelectorAll("[data-reveal-child]").forEach((child, idx) => {
        const c = child as HTMLElement;
        c.style.opacity = "0";
        c.style.transform = "translateY(25px)";
        c.style.transition = `all 0.6s cubic-bezier(0.16, 1, 0.3, 1) ${idx * 120}ms`;
      });
      obs.observe(el);
    });
    return () => obs.disconnect();
  }, []);

  const NAV = [{ l: "Dịch Vụ", h: "#services" }, { l: "Tuyến Đường", h: "#route" }, { l: "Bảng Giá", h: "#pricing" }, { l: "Đánh Giá", h: "#reviews" }, { l: "Liên Hệ", h: "#contact" }];
  const W = 1400; const P = "0 clamp(16px, 4vw, 40px)";

  return (
    <div style={{ width: "100%", maxWidth: "100vw", overflowX: "hidden" }}>
      {/* NAV */}
      <nav style={{ position: "fixed", top: 0, left: 0, right: 0, zIndex: 100, padding: scrolled ? "12px 0" : "20px 0", background: scrolled ? "rgba(0,0,0,0.9)" : "transparent", backdropFilter: scrolled ? "blur(20px)" : "none", borderBottom: scrolled ? "1px solid rgba(255,255,255,0.06)" : "none", transition: "all 0.4s" }}>
        <div style={{ maxWidth: W, margin: "0 auto", padding: P, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <a href="#" style={{ display: "flex", alignItems: "center", gap: 12, textDecoration: "none", color: "#fff" }}>
            <div style={{ width: 42, height: 42, borderRadius: 12, background: CG, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 20, boxShadow: `0 0 20px ${CS(0.4)}`, animation: "breathe 3s infinite" }}>🚗</div>
            <span style={{ fontSize: 18, fontWeight: 900 }}>XE GHÉP <span style={{ color: C1 }}>NG–HP</span></span>
          </a>
          <div style={{ display: "flex", alignItems: "center", gap: 6 }} className="nav-links">
            {NAV.map(n => <a key={n.h} href={n.h} style={{ padding: "8px 18px", borderRadius: 8, fontSize: 13, fontWeight: 500, color: "rgba(255,255,255,0.55)", textDecoration: "none", transition: "all 0.3s" }} onMouseOver={e => { e.currentTarget.style.color = "#fff"; e.currentTarget.style.background = "rgba(255,255,255,0.06)"; }} onMouseOut={e => { e.currentTarget.style.color = "rgba(255,255,255,0.55)"; e.currentTarget.style.background = "transparent"; }}>{n.l}</a>)}
          </div>
          <a href={`tel:${PHONE}`} className="nav-cta" style={{ display: "inline-flex", alignItems: "center", gap: 8, padding: "10px 24px", borderRadius: 50, background: CG, color: "#fff", fontSize: 13, fontWeight: 700, textDecoration: "none", boxShadow: `0 4px 20px ${CS(0.4)}`, backgroundSize: "200% 200%", animation: "gradientShift 3s ease infinite" }}>
            <span style={{ animation: "ring 2s infinite" }}>📞</span> Gọi Ngay
          </a>
          <button onClick={() => setMenu(!menu)} className="nav-burger" style={{ background: "none", border: "none", color: "#fff", fontSize: 28, cursor: "pointer", display: "none" }}>{menu ? "✕" : "☰"}</button>
        </div>
        {menu && <div style={{ margin: "8px 16px 0", padding: 20, borderRadius: 16, background: "rgba(17,17,17,0.95)", backdropFilter: "blur(20px)", border: "1px solid rgba(255,255,255,0.08)" }}>
          {NAV.map(n => <a key={n.h} href={n.h} onClick={() => setMenu(false)} style={{ display: "block", padding: "14px 20px", color: "rgba(255,255,255,0.6)", fontSize: 16, fontWeight: 600, textDecoration: "none", borderRadius: 8 }}>{n.l}</a>)}
          <a href={`tel:${PHONE}`} style={{ display: "flex", justifyContent: "center", marginTop: 12, padding: "12px 0", borderRadius: 12, background: CG, color: "#fff", fontWeight: 700, textDecoration: "none" }}>📞 {PD}</a>
        </div>}
      </nav>

      {/* HERO */}
      <section style={{ position: "relative", minHeight: "100vh", display: "flex", alignItems: "center", overflow: "hidden", background: "linear-gradient(135deg, #050505, #0d0605, #050505)" }}>
        <Particles />
        <div style={{ position: "absolute", top: "-20%", right: "-5%", width: 800, height: 800, borderRadius: "50%", background: `radial-gradient(circle, ${CS(0.1)} 0%, transparent 70%)`, animation: "breathe 6s ease-in-out infinite" }} />
        <div style={{ position: "absolute", bottom: "-10%", left: "-5%", width: 500, height: 500, borderRadius: "50%", background: `radial-gradient(circle, ${CS(0.05)} 0%, transparent 70%)`, animation: "breathe 8s ease-in-out infinite 2s" }} />
        {/* Animated ring */}
        <div style={{ position: "absolute", top: "50%", right: "20%", transform: "translate(50%,-50%)", width: 600, height: 600, borderRadius: "50%", border: `1px solid ${CS(0.06)}`, animation: "spinSlow 30s linear infinite", pointerEvents: "none" }} />
        <div style={{ position: "absolute", top: "50%", right: "20%", transform: "translate(50%,-50%)", width: 450, height: 450, borderRadius: "50%", border: `1px dashed ${CS(0.04)}`, animation: "spinSlow 20s linear infinite reverse", pointerEvents: "none" }} />

        <div style={{ width: "100%", maxWidth: W, margin: "0 auto", padding: "clamp(100px, 15vw, 140px) clamp(16px, 4vw, 40px) clamp(40px, 8vw, 80px)", position: "relative", zIndex: 10 }}>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 60, alignItems: "center" }} className="hero-grid">
            <div style={{ animation: "fadeInLeft 1s ease-out 0.2s both" }}>
              <div style={{ display: "inline-flex", alignItems: "center", gap: 10, padding: "6px 16px", borderRadius: 50, background: CS(0.1), border: `1px solid ${CS(0.2)}`, marginBottom: 32, animation: "slideUp 0.6s ease-out 0.5s both" }}>
                <span style={{ width: 8, height: 8, borderRadius: "50%", background: C1, boxShadow: `0 0 8px ${CS(0.8)}`, animation: "breathe 2s infinite" }} />
                <span style={{ color: C1, fontSize: 11, fontWeight: 800, letterSpacing: 2, textTransform: "uppercase" }}>Dịch vụ uy tín #1</span>
              </div>
              <h1 style={{ fontSize: "clamp(42px,12vw,72px)", fontWeight: 900, lineHeight: 1.1, marginBottom: 20, textAlign: "center", animation: "fadeInUp 0.8s ease-out 0.3s both" }}>
                Xe Ghép<br />
                <span style={{ background: `linear-gradient(135deg, ${C1}, ${C2}, #ffb347)`, backgroundSize: "200% 200%", animation: "gradientShift 4s ease infinite", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", filter: "drop-shadow(0 0 30px rgba(238,77,45,0.4))" }}>Ninh Giang — Hải Phòng</span>
              </h1>
              {/* Typewriter slogan */}
              <div style={{ marginBottom: 24, height: 28 }}>
                <span style={{ fontSize: 17, fontWeight: 600, color: "#fff", borderRight: `2px solid ${C1}`, paddingRight: 4, animation: "blink 0.8s infinite" }}>&quot;{typed}&quot;</span>
              </div>
              {/* Route bar */}
              <div style={{ display: "flex", alignItems: "center", gap: 16, padding: 16, borderRadius: 16, background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.06)", marginBottom: 24, maxWidth: 420, animation: "slideUp 0.8s ease-out 1s both" }}>
                <div style={{ display: "flex", alignItems: "center", gap: 8 }}><span style={{ width: 10, height: 10, borderRadius: "50%", background: "#22c55e", boxShadow: "0 0 8px rgba(34,197,94,0.6)", animation: "breathe 2s infinite" }} /><span style={{ fontWeight: 700, fontSize: 14 }}>Ninh Giang</span></div>
                <div style={{ flex: 1, height: 3, background: `linear-gradient(to right, #22c55e, ${C1})`, borderRadius: 2, position: "relative", overflow: "hidden" }}>
                  <div style={{ position: "absolute", top: 0, left: 0, width: 30, height: "100%", background: "linear-gradient(to right, transparent, rgba(255,255,255,0.6), transparent)", animation: "roadLine 2s linear infinite" }} />
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: 8 }}><span style={{ width: 10, height: 10, borderRadius: "50%", background: C1, boxShadow: `0 0 8px ${CS(0.6)}`, animation: "breathe 2s infinite 1s" }} /><span style={{ fontWeight: 700, fontSize: 14 }}>Hải Phòng</span></div>
              </div>
              <p style={{ fontSize: 16, color: "rgba(255,255,255,0.7)", lineHeight: 1.7, marginBottom: 32, maxWidth: 480, animation: "slideUp 0.8s ease-out 1.2s both" }}>Dịch vụ xe ghép chuyên tuyến Ninh Giang — Hải Phòng & các tỉnh lân cận. Xe VinFast đời mới, an toàn, tiện nghi. <strong style={{ color: "#fff" }}>Bạn gọi — Tôi có mặt!</strong></p>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 12, animation: "slideUp 0.8s ease-out 1.4s both", justifyContent: "center" }}>
                <a href={`tel:${PHONE}`} style={{ display: "inline-flex", alignItems: "center", gap: 10, padding: "16px 32px", borderRadius: 16, background: CG, backgroundSize: "200% 200%", color: "#fff", fontWeight: 800, fontSize: 16, textDecoration: "none", boxShadow: `0 8px 30px ${CS(0.4)}`, animation: "pulseGlow 3s infinite, gradientShift 3s ease infinite", transition: "all 0.3s", position: "relative", overflow: "hidden" }}>
                  <span style={{ position: "absolute", inset: 0, background: "linear-gradient(90deg, transparent, rgba(255,255,255,0.15), transparent)", backgroundSize: "200% 100%", animation: "shimmer 2s infinite" }} />
                  <span style={{ animation: "ring 2s infinite", position: "relative", zIndex: 1 }}>📞</span><span style={{ position: "relative", zIndex: 1 }}>{PD}</span>
                </a>
                <a href={ZALO} target="_blank" rel="noopener noreferrer" style={{ display: "inline-flex", alignItems: "center", gap: 10, padding: "16px 32px", borderRadius: 16, background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.08)", color: "#fff", fontWeight: 600, fontSize: 16, textDecoration: "none", transition: "all 0.3s" }} onMouseOver={e => { e.currentTarget.style.background = "rgba(255,255,255,0.1)"; e.currentTarget.style.borderColor = CS(0.3); e.currentTarget.style.transform = "translateY(-3px)"; }} onMouseOut={e => { e.currentTarget.style.background = "rgba(255,255,255,0.05)"; e.currentTarget.style.borderColor = "rgba(255,255,255,0.08)"; e.currentTarget.style.transform = "translateY(0)"; }}>💬 Nhắn Zalo</a>
              </div>
              {/* Stats with counter */}
              <div style={{ display: "flex", gap: 40, marginTop: 48, paddingTop: 32, borderTop: "1px solid rgba(255,255,255,0.06)", animation: "fadeInUp 0.8s ease-out 1.8s both", justifyContent: "center", flexWrap: "wrap" }}>
                {[{ end: 5, suf: "+", l: "Năm kinh nghiệm" }, { end: 10, suf: "K+", l: "Lượt khách" }, { end: 5, suf: ".0 ★", l: "Đánh giá" }].map((s, i) => (
                  <div key={i}><div style={{ fontSize: "clamp(24px,3vw,32px)", fontWeight: 900, background: `linear-gradient(to right, ${C1}, ${C2})`, WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}><Counter end={s.end} suffix={s.suf} /></div><div style={{ fontSize: 11, color: "rgba(255,255,255,0.25)", textTransform: "uppercase", letterSpacing: 2, marginTop: 4, fontWeight: 600 }}>{s.l}</div></div>
                ))}
              </div>
            </div>
            {/* Car with drive-in effect */}
            <div style={{ position: "relative", animation: "carDrive 1.2s cubic-bezier(0.34,1.56,0.64,1) 0.3s both" }}>
              <div style={{ borderRadius: 24, overflow: "hidden", boxShadow: `0 20px 80px rgba(0,0,0,0.5), 0 0 60px ${CS(0.15)}`, transition: "all 0.5s", cursor: "pointer" }} onMouseOver={e => { e.currentTarget.style.transform = "scale(1.03) rotate(-1deg)"; e.currentTarget.style.boxShadow = `0 30px 100px rgba(0,0,0,0.6), 0 0 80px ${CS(0.25)}`; }} onMouseOut={e => { e.currentTarget.style.transform = "scale(1) rotate(0)"; e.currentTarget.style.boxShadow = `0 20px 80px rgba(0,0,0,0.5), 0 0 60px ${CS(0.15)}`; }}>
                <AutoVideo src="/xe 2.mp4" style={{ width: "100%", height: "auto", display: "block" }} />
              </div>
              <div style={{ position: "absolute", bottom: -32, left: "10%", right: "10%", height: 80, background: `radial-gradient(ellipse, ${CS(0.35)} 0%, transparent 70%)`, filter: "blur(30px)", animation: "breathe 4s infinite" }} />
              {/* Floating badge */}
              <div style={{ position: "absolute", bottom: -16, left: 24, padding: "12px 20px", borderRadius: 16, background: "rgba(17,17,17,0.9)", backdropFilter: "blur(20px)", border: `1px solid ${CS(0.15)}`, boxShadow: "0 8px 30px rgba(0,0,0,0.3)", animation: "float 3s ease-in-out infinite, borderGlow 3s infinite" }}>
                <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                  <div style={{ width: 40, height: 40, borderRadius: 12, background: "linear-gradient(135deg, #22c55e, #10b981)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18 }}>✓</div>
                  <div><div style={{ fontSize: 14, fontWeight: 700 }}>VinFast Đời Mới</div><div style={{ fontSize: 11, color: "rgba(255,255,255,0.35)" }}>Sạch sẽ · Điều hòa mát</div></div>
                </div>
              </div>
              {/* Speed lines */}
              <div style={{ position: "absolute", top: "30%", left: -40, width: 35, height: 2, background: `linear-gradient(to right, transparent, ${CS(0.4)})`, animation: "fadeInLeft 0.5s ease-out 1.2s both" }} />
              <div style={{ position: "absolute", top: "45%", left: -60, width: 50, height: 2, background: `linear-gradient(to right, transparent, ${CS(0.3)})`, animation: "fadeInLeft 0.5s ease-out 1.4s both" }} />
              <div style={{ position: "absolute", top: "60%", left: -30, width: 25, height: 2, background: `linear-gradient(to right, transparent, ${CS(0.2)})`, animation: "fadeInLeft 0.5s ease-out 1.6s both" }} />
            </div>
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section id="services" style={{ padding: "120px 0", position: "relative", background: "linear-gradient(to bottom, #050505, #0a0a0a)" }}>
        <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 1, background: "linear-gradient(to right, transparent, rgba(255,255,255,0.05), transparent)" }} />
        <div style={{ maxWidth: W, margin: "0 auto", padding: P }}>
          <div style={{ textAlign: "center", marginBottom: 72 }} data-reveal="scale">
            <div style={{ display: "inline-flex", alignItems: "center", gap: 8, padding: "6px 16px", borderRadius: 50, background: CS(0.08), border: `1px solid ${CS(0.15)}`, color: C1, fontSize: 11, fontWeight: 800, letterSpacing: 2, textTransform: "uppercase", marginBottom: 20 }}>✨ Dịch Vụ Nổi Bật</div>
            <h2 style={{ fontSize: "clamp(28px,4vw,48px)", fontWeight: 900, marginBottom: 16 }}>Tại Sao Chọn <span style={{ background: `linear-gradient(to right, ${C1}, ${C2})`, backgroundSize: "200% 200%", animation: "gradientShift 4s ease infinite", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>Chúng Tôi?</span></h2>
            <p style={{ color: "rgba(255,255,255,0.65)", maxWidth: 520, margin: "0 auto", fontSize: 15, lineHeight: 1.6 }}>Cam kết mang đến trải nghiệm di chuyển tốt nhất</p>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 20 }} className="services-grid" data-reveal="up">
            {[{ i: "🚗", t: "Xe VinFast Đời Mới", d: "Xe sạch sẽ, điều hòa mát lạnh, nội thất tiện nghi." }, { i: "📍", t: "Đón Tận Nơi", d: "Đón trả khách tận nhà, không cần ra bến xe." }, { i: "💰", t: "Giá Hợp Lý", d: "Giá cạnh tranh, cố định. Không phát sinh chi phí." }, { i: "⏰", t: "Chạy Hàng Ngày", d: "Nhiều chuyến từ sáng đến tối, luôn sẵn sàng." }, { i: "🛡️", t: "An Toàn Tuyệt Đối", d: "Tài xế kinh nghiệm, xe bảo dưỡng thường xuyên." }, { i: "👨‍👩‍👧‍👦", t: "Bao Xe Riêng", d: "Bao nguyên xe cho gia đình, nhóm bạn." }].map((f, idx) => (
              <div key={idx} data-reveal-child style={{ padding: 32, borderRadius: 20, background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.05)", transition: "all 0.5s", cursor: "default" }}
                onMouseOver={e => { e.currentTarget.style.background = "rgba(255,255,255,0.05)"; e.currentTarget.style.borderColor = CS(0.3); e.currentTarget.style.transform = "translateY(-8px) scale(1.02)"; e.currentTarget.style.boxShadow = `0 20px 40px ${CS(0.1)}`; }}
                onMouseOut={e => { e.currentTarget.style.background = "rgba(255,255,255,0.02)"; e.currentTarget.style.borderColor = "rgba(255,255,255,0.05)"; e.currentTarget.style.transform = "translateY(0) scale(1)"; e.currentTarget.style.boxShadow = "none"; }}>
                <div style={{ width: 52, height: 52, borderRadius: 14, background: CS(0.12), display: "flex", alignItems: "center", justifyContent: "center", fontSize: 24, marginBottom: 20, transition: "all 0.4s" }}>{f.i}</div>
                <h3 style={{ fontSize: 17, fontWeight: 700, marginBottom: 8 }}>{f.t}</h3>
                <p style={{ fontSize: 14, color: "rgba(255,255,255,0.6)", lineHeight: 1.6 }}>{f.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ROUTE */}
      <section id="route" style={{ padding: "120px 0", background: "#080808" }}>
        <div style={{ maxWidth: W, margin: "0 auto", padding: P }}>
          <div style={{ textAlign: "center", marginBottom: 72 }} data-reveal="scale">
            <div style={{ display: "inline-flex", alignItems: "center", gap: 8, padding: "6px 16px", borderRadius: 50, background: CS(0.08), border: `1px solid ${CS(0.15)}`, color: C1, fontSize: 11, fontWeight: 800, letterSpacing: 2, textTransform: "uppercase", marginBottom: 20 }}>🗺️ Tuyến Đường</div>
            <h2 style={{ fontSize: "clamp(28px,4vw,48px)", fontWeight: 900, marginBottom: 16 }}>Ninh Giang <span style={{ background: `linear-gradient(to right, ${C1}, ${C2})`, WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>⟷</span> Hải Phòng</h2>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "3fr 2fr", gap: 32, alignItems: "stretch" }} className="route-grid">
            <div style={{ borderRadius: 24, overflow: "hidden", position: "relative" }} data-reveal="left">
              <AutoVideo src="/Xe 1.mp4" style={{ width: "100%", height: "100%", objectFit: "cover" as const, display: "block", minHeight: 360 }} />
              <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to top, rgba(0,0,0,0.7), transparent, rgba(0,0,0,0.2))" }} />
              <div style={{ position: "absolute", bottom: 24, left: 24 }}><div style={{ display: "inline-flex", alignItems: "center", gap: 10, padding: "10px 20px", borderRadius: 14, background: "rgba(255,255,255,0.1)", backdropFilter: "blur(20px)", border: "1px solid rgba(255,255,255,0.08)" }}><span style={{ width: 8, height: 8, borderRadius: "50%", background: "#22c55e", boxShadow: "0 0 8px rgba(34,197,94,0.8)", animation: "breathe 2s infinite" }} /><span style={{ fontSize: 13, fontWeight: 600 }}>45–60 phút · Chạy hàng ngày</span></div></div>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 16 }} data-reveal="right">
              {[{ i: "🟢", t: "Điểm Đón", d: "Ninh Giang, Hải Dương & vùng lân cận" }, { i: "🔴", t: "Điểm Đến", d: "TP. Hải Phòng & các quận/huyện" }, { i: "⏱️", t: "Thời Gian", d: "45–60 phút tùy điểm đón/trả" }, { i: "📅", t: "Lịch Chạy", d: "Hàng ngày, nhiều chuyến sáng – tối" }].map((d, idx) => (
                <div key={idx} data-reveal-child style={{ flex: 1, display: "flex", alignItems: "center", gap: 16, padding: 20, borderRadius: 16, background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.05)", transition: "all 0.3s" }}
                  onMouseOver={e => { e.currentTarget.style.borderColor = CS(0.2); e.currentTarget.style.background = "rgba(255,255,255,0.04)"; e.currentTarget.style.transform = "translateX(6px)"; }}
                  onMouseOut={e => { e.currentTarget.style.borderColor = "rgba(255,255,255,0.05)"; e.currentTarget.style.background = "rgba(255,255,255,0.02)"; e.currentTarget.style.transform = "translateX(0)"; }}>
                  <div style={{ width: 44, height: 44, borderRadius: 12, background: CS(0.1), display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18, flexShrink: 0 }}>{d.i}</div>
                  <div><div style={{ fontSize: 14, fontWeight: 700 }}>{d.t}</div><div style={{ fontSize: 12, color: "rgba(255,255,255,0.3)", marginTop: 2 }}>{d.d}</div></div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* PRICING */}
      <section id="pricing" style={{ padding: "120px 0", background: "linear-gradient(to bottom, #050505, #0a0a0a)" }}>
        <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 1, background: "linear-gradient(to right, transparent, rgba(255,255,255,0.05), transparent)" }} />
        <div style={{ maxWidth: W, margin: "0 auto", padding: P }}>
          <div style={{ textAlign: "center", marginBottom: 72 }} data-reveal="scale">
            <div style={{ display: "inline-flex", alignItems: "center", gap: 8, padding: "6px 16px", borderRadius: 50, background: CS(0.08), border: `1px solid ${CS(0.15)}`, color: C1, fontSize: 11, fontWeight: 800, letterSpacing: 2, textTransform: "uppercase", marginBottom: 20 }}>💰 Bảng Giá</div>
            <h2 style={{ fontSize: "clamp(28px,4vw,48px)", fontWeight: 900, marginBottom: 16 }}>Giá Cả <span style={{ background: `linear-gradient(to right, ${C1}, ${C2})`, WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>Minh Bạch</span></h2>
            <p style={{ color: "rgba(255,255,255,0.35)", fontSize: 15 }}>Không phát sinh · Không ẩn phí</p>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 24, maxWidth: 900, margin: "0 auto" }} className="pricing-grid" data-reveal="up">
            {[{ icon: "🚗", name: "Xe Ghép", sub: "Ghép chung, tiết kiệm", unit: "/người", features: ["Đón tận nơi, trả tận nhà", "Xe VinFast đời mới", "Điều hòa mát lạnh", "Tài xế kinh nghiệm", "Chạy hàng ngày"], pop: false }, { icon: "🚘", name: "Bao Xe Riêng", sub: "Bao trọn xe, linh hoạt", unit: "/chuyến", features: ["Xe riêng, không ghép", "Linh hoạt giờ khởi hành", "Xe VinFast đời mới", "Đón trả tận nơi", "Phù hợp gia đình, nhóm"], pop: true }].map((p, idx) => (
              <div key={idx} data-reveal-child style={{ padding: 36, borderRadius: 24, background: p.pop ? `linear-gradient(to bottom, ${CS(0.06)}, rgba(255,255,255,0.02))` : "rgba(255,255,255,0.02)", border: `1px solid ${p.pop ? CS(0.2) : "rgba(255,255,255,0.06)"}`, transition: "all 0.5s", position: "relative" }}
                onMouseOver={e => { e.currentTarget.style.transform = "translateY(-8px)"; e.currentTarget.style.boxShadow = `0 20px 50px ${CS(0.15)}`; }}
                onMouseOut={e => { e.currentTarget.style.transform = "translateY(0)"; e.currentTarget.style.boxShadow = "none"; }}>
                {p.pop && <div style={{ position: "absolute", top: -12, left: "50%", transform: "translateX(-50%)", padding: "5px 20px", borderRadius: 50, background: CG, fontSize: 11, fontWeight: 800, letterSpacing: 1, boxShadow: `0 4px 15px ${CS(0.4)}`, animation: "breathe 3s infinite" }}>⭐ PHỔ BIẾN</div>}
                <div style={{ fontSize: 40, marginBottom: 16, marginTop: p.pop ? 8 : 0 }}>{p.icon}</div>
                <h3 style={{ fontSize: 22, fontWeight: 800, marginBottom: 4 }}>{p.name}</h3>
                <p style={{ fontSize: 13, color: "rgba(255,255,255,0.3)", marginBottom: 24 }}>{p.sub}</p>
                <div style={{ marginBottom: 24 }}><span style={{ fontSize: 38, fontWeight: 900, background: `linear-gradient(to right, ${C1}, ${C2})`, WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>Liên hệ</span><span style={{ fontSize: 14, color: "rgba(255,255,255,0.25)", marginLeft: 4 }}>{p.unit}</span></div>
                <ul style={{ listStyle: "none", marginBottom: 32 }}>{p.features.map((f, i) => <li key={i} style={{ display: "flex", alignItems: "center", gap: 12, padding: "10px 0", fontSize: 13, color: "rgba(255,255,255,0.45)", borderBottom: "1px solid rgba(255,255,255,0.03)" }}><span style={{ width: 20, height: 20, borderRadius: "50%", background: CS(0.12), display: "flex", alignItems: "center", justifyContent: "center", fontSize: 10, color: C1, flexShrink: 0 }}>✓</span>{f}</li>)}</ul>
                <a href={`tel:${PHONE}`} style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 8, width: "100%", padding: 16, borderRadius: 16, background: p.pop ? CG : "rgba(255,255,255,0.05)", border: p.pop ? "none" : "1px solid rgba(255,255,255,0.06)", color: "#fff", fontWeight: 700, fontSize: 14, textDecoration: "none", boxShadow: p.pop ? `0 4px 20px ${CS(0.3)}` : "none", position: "relative", overflow: "hidden", transition: "all 0.3s" }}>
                  {p.pop && <span style={{ position: "absolute", inset: 0, background: "linear-gradient(90deg, transparent, rgba(255,255,255,0.1), transparent)", backgroundSize: "200% 100%", animation: "shimmer 2.5s infinite" }} />}
                  <span style={{ position: "relative", zIndex: 1 }}>📞 Gọi Đặt Xe</span>
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* REVIEWS */}
      <section id="reviews" style={{ padding: "120px 0", background: "#080808" }}>
        <div style={{ maxWidth: W, margin: "0 auto", padding: P }}>
          <div style={{ textAlign: "center", marginBottom: 72 }} data-reveal="scale">
            <div style={{ display: "inline-flex", alignItems: "center", gap: 8, padding: "6px 16px", borderRadius: 50, background: CS(0.08), border: `1px solid ${CS(0.15)}`, color: C1, fontSize: 11, fontWeight: 800, letterSpacing: 2, textTransform: "uppercase", marginBottom: 20 }}>💬 Phản Hồi</div>
            <h2 style={{ fontSize: "clamp(28px,4vw,48px)", fontWeight: 900 }}>Khách Hàng <span style={{ background: `linear-gradient(to right, ${C1}, ${C2})`, WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>Nói Gì?</span></h2>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 20 }} className="reviews-grid" data-reveal="up">
            {[{ t: "Xe sạch, bác tài cẩn thận. Đón tận nhà rất tiện. Sẽ đi lại!", n: "Chị Hương", r: "NG → HP", in: "H", c: "#ec4899" }, { t: "Đi nhiều lần, lần nào cũng hài lòng. Xe VinFast mới, êm lắm!", n: "Anh Minh", r: "HP → NG", in: "M", c: "#3b82f6" }, { t: "Cả nhà bao xe đi HP, rất tiện. Bác tài vui tính, nhiệt tình!", n: "Chị Lan", r: "NG → HP", in: "L", c: "#8b5cf6" }].map((t, i) => (
              <div key={i} data-reveal-child style={{ padding: 28, borderRadius: 20, background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.05)", transition: "all 0.5s" }}
                onMouseOver={e => { e.currentTarget.style.transform = "translateY(-6px)"; e.currentTarget.style.borderColor = CS(0.2); e.currentTarget.style.boxShadow = `0 15px 35px ${CS(0.08)}`; }}
                onMouseOut={e => { e.currentTarget.style.transform = "translateY(0)"; e.currentTarget.style.borderColor = "rgba(255,255,255,0.05)"; e.currentTarget.style.boxShadow = "none"; }}>
                <div style={{ color: C1, fontSize: 13, letterSpacing: 3, marginBottom: 16 }}>★★★★★</div>
                <p style={{ fontSize: 14, color: "rgba(255,255,255,0.45)", lineHeight: 1.7, marginBottom: 24, fontStyle: "italic" }}>&quot;{t.t}&quot;</p>
                <div style={{ display: "flex", alignItems: "center", gap: 12, paddingTop: 20, borderTop: "1px solid rgba(255,255,255,0.05)" }}>
                  <div style={{ width: 40, height: 40, borderRadius: "50%", background: t.c, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 14, fontWeight: 700 }}>{t.in}</div>
                  <div><div style={{ fontSize: 14, fontWeight: 600 }}>{t.n}</div><div style={{ fontSize: 11, color: "rgba(255,255,255,0.25)" }}>{t.r}</div></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* KHU VỰC PHỤC VỤ */}
      <section style={{ padding: "80px 0", background: "#050505" }} data-reveal="up">
        <div style={{ maxWidth: W, margin: "0 auto", padding: P, textAlign: "center" }}>
          <div style={{ display: "inline-flex", alignItems: "center", gap: 8, padding: "6px 16px", borderRadius: 50, background: CS(0.08), border: `1px solid ${CS(0.15)}`, color: C1, fontSize: 11, fontWeight: 800, letterSpacing: 2, textTransform: "uppercase", marginBottom: 20 }}>🗺️ Phạm Vi Hoạt Động</div>
          <h2 style={{ fontSize: "clamp(26px,4vw,44px)", fontWeight: 900, marginBottom: 16 }}>Ở Đâu Cũng <span style={{ background: `linear-gradient(to right, ${C1}, ${C2})`, WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>Có Mặt!</span></h2>
          <p style={{ color: "rgba(255,255,255,0.4)", maxWidth: 600, margin: "0 auto 40px", fontSize: 15, lineHeight: 1.7 }}>Không chỉ tuyến Ninh Giang — Hải Phòng, chúng tôi phục vụ cả các tỉnh lân cận. <strong style={{ color: "rgba(255,255,255,0.7)" }}>Chỉ cần bạn gọi, tôi sẽ có mặt!</strong></p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 12, justifyContent: "center", maxWidth: 700, margin: "0 auto" }} data-reveal="scale">
            {["📍 Ninh Giang", "📍 Hải Phòng", "📍 Hải Dương", "📍 Hưng Yên", "📍 Thái Bình", "📍 Hà Nội", "📍 Quảng Ninh", "📍 Bắc Ninh", "📍 Nam Định"].map((area, i) => (
              <div key={i} data-reveal-child style={{ padding: "12px 24px", borderRadius: 50, background: i < 2 ? CS(0.12) : "rgba(255,255,255,0.03)", border: `1px solid ${i < 2 ? CS(0.25) : "rgba(255,255,255,0.06)"}`, color: i < 2 ? C1 : "rgba(255,255,255,0.5)", fontSize: 14, fontWeight: i < 2 ? 700 : 500, transition: "all 0.3s", cursor: "default" }}
                onMouseOver={e => { e.currentTarget.style.background = CS(0.15); e.currentTarget.style.borderColor = CS(0.3); e.currentTarget.style.color = C1; e.currentTarget.style.transform = "translateY(-3px)"; }}
                onMouseOut={e => { e.currentTarget.style.background = i < 2 ? CS(0.12) : "rgba(255,255,255,0.03)"; e.currentTarget.style.borderColor = i < 2 ? CS(0.25) : "rgba(255,255,255,0.06)"; e.currentTarget.style.color = i < 2 ? C1 : "rgba(255,255,255,0.5)"; e.currentTarget.style.transform = "translateY(0)"; }}>
                {area}
              </div>
            ))}
          </div>
          <p style={{ marginTop: 32, fontSize: 13, color: "rgba(255,255,255,0.25)", lineHeight: 1.6 }}>Và nhiều khu vực khác... Liên hệ để biết thêm chi tiết!</p>
        </div>
      </section>

      {/* CTA */}
      <section id="contact" style={{ padding: "120px 0", background: "linear-gradient(to bottom, #050505, #0a0a0a)" }}>
        <div style={{ maxWidth: W, margin: "0 auto", padding: P }}>
          <div style={{ maxWidth: 700, margin: "0 auto", textAlign: "center", padding: "clamp(32px, 6vw, 64px) clamp(20px, 5vw, 40px)", borderRadius: 32, background: `linear-gradient(to bottom, ${CS(0.06)}, rgba(255,255,255,0.01))`, border: `1px solid ${CS(0.12)}`, position: "relative", overflow: "hidden", animation: "borderGlow 4s infinite" }} data-reveal="zoom">
            <div style={{ position: "absolute", top: "50%", left: "50%", transform: "translate(-50%,-50%)", width: 400, height: 400, borderRadius: "50%", background: `radial-gradient(circle, ${CS(0.06)} 0%, transparent 70%)`, animation: "breathe 5s infinite" }} />
            <h2 style={{ fontSize: "clamp(28px,4vw,40px)", fontWeight: 900, marginBottom: 16, position: "relative" }}>Đặt Xe Ngay!</h2>
            <p style={{ color: "rgba(255,255,255,0.35)", marginBottom: 32, position: "relative", fontSize: 15, lineHeight: 1.6 }}>Ở đâu cũng chạy — Chỉ cần bạn gọi!<br />Phục vụ Ninh Giang, Hải Phòng & tỉnh lân cận</p>
            <a href={`tel:${PHONE}`} style={{ display: "inline-flex", alignItems: "center", gap: 10, padding: "clamp(14px, 3vw, 20px) clamp(24px, 6vw, 48px)", borderRadius: 20, background: CG, backgroundSize: "200% 200%", color: "#fff", fontSize: "clamp(20px, 5vw, 28px)", fontWeight: 900, textDecoration: "none", position: "relative", boxShadow: `0 8px 40px ${CS(0.4)}`, letterSpacing: 2, animation: "pulseGlow 3s infinite, gradientShift 3s ease infinite", overflow: "hidden", whiteSpace: "nowrap" }}>
              <span style={{ position: "absolute", inset: 0, background: "linear-gradient(90deg, transparent, rgba(255,255,255,0.15), transparent)", backgroundSize: "200% 100%", animation: "shimmer 2s infinite" }} />
              <span style={{ fontSize: "clamp(22px, 5.5vw, 32px)", animation: "ring 2s infinite", position: "relative", zIndex: 1 }}>📞</span><span style={{ position: "relative", zIndex: 1 }}>{PD}</span>
            </a>
            <p style={{ marginTop: 24, fontSize: 13, color: "rgba(255,255,255,0.2)", position: "relative" }}>📍 Thôn Đông Bình, Xã Khúc Thừa Dụ, TP. Hải Phòng</p>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer style={{ padding: "64px 0 32px", borderTop: "1px solid rgba(255,255,255,0.03)", background: "#050505" }}>
        <div style={{ maxWidth: W, margin: "0 auto", padding: P }}>
          <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr 1fr 1fr", gap: 48, marginBottom: 48 }} className="footer-grid">
            <div>
              <h3 style={{ fontSize: 18, fontWeight: 900, marginBottom: 12 }}>XE GHÉP <span style={{ color: C1 }}>NG–HP</span></h3>
              <p style={{ fontSize: 15, color: "rgba(255,255,255,0.75)", lineHeight: 1.6, marginBottom: 20 }}>Dịch vụ xe ghép chuyên tuyến Ninh Giang — Hải Phòng.<br />Uy tín · An toàn · Giá hợp lý</p>
              <div style={{ display: "flex", gap: 8, justifyContent: "center" }}>
                {[{ h: `tel:${PHONE}`, i: "📞" }, { h: ZALO, i: "💬" }, { h: "https://facebook.com", i: "📘" }].map((s, i) => <a key={i} href={s.h} target={s.h.startsWith("http") ? "_blank" : undefined} rel={s.h.startsWith("http") ? "noopener noreferrer" : undefined} style={{ width: 36, height: 36, borderRadius: 10, background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.05)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 16, textDecoration: "none", transition: "all 0.3s" }} onMouseOver={e => { e.currentTarget.style.background = CS(0.15); e.currentTarget.style.borderColor = CS(0.3); e.currentTarget.style.transform = "translateY(-3px)"; }} onMouseOut={e => { e.currentTarget.style.background = "rgba(255,255,255,0.03)"; e.currentTarget.style.borderColor = "rgba(255,255,255,0.05)"; e.currentTarget.style.transform = "translateY(0)"; }}>{s.i}</a>)}
              </div>
            </div>
            {[{ t: "DỊCH VỤ", l: ["Xe Ghép", "Bao Xe Riêng", "Đón Tận Nơi", "Bảng Giá"], h: ["#services", "#services", "#services", "#pricing"] }, { t: "TUYẾN ĐƯỜNG", l: ["NG → HP", "HP → NG", "Các điểm đón", "Lịch chạy"], h: ["#route", "#route", "#route", "#route"] }].map((c, i) => (
              <div key={i}><h4 style={{ fontSize: 14, fontWeight: 700, textTransform: "uppercase", letterSpacing: 2, color: "rgba(255,255,255,0.6)", marginBottom: 20 }}>{c.t}</h4><ul style={{ listStyle: "none" }}>{c.l.map((l, j) => <li key={j} style={{ marginBottom: 14 }}><a href={c.h[j]} style={{ fontSize: 15, color: "rgba(255,255,255,0.4)", textDecoration: "none", transition: "color 0.3s" }} onMouseOver={e => { e.currentTarget.style.color = C1; }} onMouseOut={e => { e.currentTarget.style.color = "rgba(255,255,255,0.4)"; }}>{l}</a></li>)}</ul></div>
            ))}
            {/* LIÊN HỆ with QR */}
            <div>
              <h4 style={{ fontSize: 14, fontWeight: 700, textTransform: "uppercase", letterSpacing: 2, color: "rgba(255,255,255,0.6)", marginBottom: 20 }}>LIÊN HỆ</h4>
              <a href={ZALO} target="_blank" rel="noopener noreferrer" style={{ display: "block", width: 130, height: 130, borderRadius: 14, background: "#fff", padding: 8, marginBottom: 12, transition: "all 0.3s", boxShadow: "0 4px 15px rgba(0,0,0,0.3)", margin: "0 auto 12px" }} onMouseOver={e => { e.currentTarget.style.transform = "scale(1.05)"; e.currentTarget.style.boxShadow = `0 8px 25px ${CS(0.3)}`; }} onMouseOut={e => { e.currentTarget.style.transform = "scale(1)"; e.currentTarget.style.boxShadow = "0 4px 15px rgba(0,0,0,0.3)"; }}>
                <Image src="/qr zalo.png" alt="QR Zalo" width={108} height={108} style={{ width: "100%", height: "100%", objectFit: "contain", borderRadius: 8 }} />
              </a>
              <p style={{ fontSize: 14, color: "rgba(255,255,255,0.5)", marginBottom: 16, fontWeight: 600 }}>📱 Quét mã để vào Zalo</p>
              <ul style={{ listStyle: "none" }}>
                <li style={{ marginBottom: 14 }}><a href={`tel:${PHONE}`} style={{ fontSize: 15, color: "rgba(255,255,255,0.4)", textDecoration: "none", transition: "color 0.3s" }} onMouseOver={e => { e.currentTarget.style.color = C1; }} onMouseOut={e => { e.currentTarget.style.color = "rgba(255,255,255,0.4)"; }}>📞 {PD}</a></li>
                <li style={{ marginBottom: 14 }}><a href="#contact" style={{ fontSize: 15, color: "rgba(255,255,255,0.4)", textDecoration: "none", transition: "color 0.3s" }} onMouseOver={e => { e.currentTarget.style.color = C1; }} onMouseOut={e => { e.currentTarget.style.color = "rgba(255,255,255,0.4)"; }}>📍 Đông Bình, Hải Phòng</a></li>
                <li style={{ marginBottom: 14 }}><a href="#contact" style={{ fontSize: 15, color: "rgba(255,255,255,0.4)", textDecoration: "none", transition: "color 0.3s" }} onMouseOver={e => { e.currentTarget.style.color = C1; }} onMouseOut={e => { e.currentTarget.style.color = "rgba(255,255,255,0.4)"; }}>🕐 Hàng ngày</a></li>
              </ul>
            </div>
          </div>
          <div style={{ paddingTop: 24, borderTop: "1px solid rgba(255,255,255,0.03)", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 12 }}>
            <p style={{ fontSize: 13, color: "rgba(255,255,255,0.25)" }}>© 2025 Xe Ghép Ninh Giang — Hải Phòng</p>
            <p style={{ fontSize: 13, color: "rgba(255,255,255,0.25)" }}>Hotline: <strong style={{ color: C1 }}>{PD}</strong></p>
          </div>
        </div>
      </footer>

      {/* FLOATING ZALO */}
      <a href={ZALO} target="_blank" rel="noopener noreferrer" style={{ position: "fixed", bottom: 100, right: 24, zIndex: 999, width: 56, height: 56, borderRadius: "50%", background: "linear-gradient(135deg, #0068ff, #0099ff)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 12, fontWeight: 900, color: "#fff", textDecoration: "none", boxShadow: "0 4px 20px rgba(0,104,255,0.5)", animation: "float 3s ease-in-out infinite" }}>Zalo</a>

      {/* FIXED PHONE BAR - ALWAYS VISIBLE */}
      <div style={{ position: "fixed", bottom: 0, left: 0, right: 0, zIndex: 999, padding: "10px 20px", display: "flex", justifyContent: "center", alignItems: "center", background: "linear-gradient(to top, rgba(0,0,0,0.95), rgba(0,0,0,0.8))", backdropFilter: "blur(15px)", borderTop: `1px solid ${CS(0.2)}` }}>
        <a href={`tel:${PHONE}`} style={{
          display: "inline-flex", alignItems: "center", justifyContent: "center", gap: 10,
          padding: "14px clamp(24px, 6vw, 48px)", borderRadius: 18,
          background: CG, backgroundSize: "200% 200%",
          color: "#fff", fontSize: "clamp(18px, 4.5vw, 22px)", fontWeight: 900, letterSpacing: 2,
          textDecoration: "none", position: "relative", overflow: "hidden",
          boxShadow: `0 0 20px ${CS(0.5)}, 0 0 50px ${CS(0.2)}`,
          animation: "pulseGlow 2s infinite, gradientShift 3s ease infinite",
          transition: "all 0.3s", whiteSpace: "nowrap"
        }}>
          <span style={{ position: "absolute", inset: 0, background: "linear-gradient(90deg, transparent, rgba(255,255,255,0.2), transparent)", backgroundSize: "200% 100%", animation: "shimmer 1.5s infinite" }} />
          <span style={{ animation: "ring 1.5s infinite", fontSize: "clamp(20px, 5vw, 26px)", position: "relative", zIndex: 1 }}>📞</span>
          <span style={{ position: "relative", zIndex: 1 }}>{PD}</span>
        </a>
      </div>

      <style jsx>{`
        .hero-grid{grid-template-columns:1fr 1fr!important}
        .services-grid{grid-template-columns:repeat(3,1fr)!important}
        .route-grid{grid-template-columns:3fr 2fr!important}
        .pricing-grid{grid-template-columns:1fr 1fr!important}
        .reviews-grid{grid-template-columns:repeat(3,1fr)!important}
        .footer-grid{grid-template-columns:2fr 1fr 1fr 1fr!important}

        @media(max-width:1024px){
          .hero-grid{grid-template-columns:1fr!important}
          .route-grid{grid-template-columns:1fr!important}
          .footer-grid{grid-template-columns:1fr 1fr!important}
        }

        @media(max-width:768px){
          .hero-grid{grid-template-columns:1fr!important;gap:32px!important;text-align:center!important}
          .services-grid{grid-template-columns:1fr!important;gap:14px!important}
          .route-grid{grid-template-columns:1fr!important;gap:20px!important}
          .pricing-grid{grid-template-columns:1fr!important;gap:20px!important}
          .reviews-grid{grid-template-columns:1fr!important;gap:14px!important}
          .footer-grid{grid-template-columns:1fr!important;gap:32px!important;text-align:center!important}
        }
      `}</style>

      <style jsx global>{`
        /* Nav responsive */
        .nav-links{display:flex!important}
        .nav-cta{display:inline-flex!important}
        .nav-burger{display:none!important}

        @media(max-width:900px){
          .nav-links{display:none!important}
          .nav-cta{display:none!important}
          .nav-burger{display:block!important}
        }

        @media(max-width:768px){
          /* Base mobile layout */
          body{font-size:16px!important}
          section{padding:56px 0!important}
          
          /* Hero mobile */
          h1{font-size:clamp(32px,9vw,48px)!important;line-height:1.15!important}
          
          /* Section headings bigger */
          h2{font-size:clamp(24px,7vw,36px)!important}
          h3{font-size:20px!important}
          h4{font-size:15px!important}
          
          /* ALL text bigger & more visible */
          p{font-size:16px!important;line-height:1.7!important;color:rgba(255,255,255,0.75)!important}
          a{font-size:15px!important}
          span{font-size:14px!important}
          li{font-size:15px!important;margin-bottom:12px!important}
          
          /* Footer text WHITE */
          footer p, footer a, footer li, footer span{
            color:rgba(255,255,255,0.8)!important;
          }
          footer h4{
            color:#fff!important;
            font-size:16px!important;
          }
          
          /* Floating zalo: move above fixed bar */
          a[style*="position: fixed"][style*="bottom: 100"]{
            bottom:76px!important;
            right:12px!important;
            width:48px!important;
            height:48px!important;
            font-size:10px!important;
          }
          
          /* Fixed phone bar mobile */
          div[style*="position: fixed"][style*="bottom: 0"]{
            padding:6px 10px!important;
          }
          div[style*="position: fixed"][style*="bottom: 0"] a{
            padding:10px 24px!important;
            font-size:16px!important;
            border-radius:12px!important;
            letter-spacing:1px!important;
            gap:8px!important;
          }
          
          /* Hero buttons stack */
          div[style*="display: flex"][style*="flex-wrap: wrap"]{justify-content:center!important}
          
          /* Stats wrap */
          div[style*="gap: 40"][style*="marginTop: 48"]{gap:20px!important;justify-content:center!important;flex-wrap:wrap!important}
          
          /* Route info cards full width */
          div[style*="flex: 1"][style*="borderRadius: 16"]{flex:auto!important}
        }
      `}</style>
    </div>
  );
}
