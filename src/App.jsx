import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowRight, Zap, Bot, LayoutGrid, Smartphone } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

/* ─────────────────────────────────────────────
   NAVBAR — "The Floating Island"
   ───────────────────────────────────────────── */
function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const navRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => setScrolled(!entry.isIntersecting),
      { threshold: 0.1 },
    );
    const hero = document.getElementById("hero");
    if (hero) observer.observe(hero);
    return () => observer.disconnect();
  }, []);

  return (
    <nav
      ref={navRef}
      className={`fixed top-4 left-1/2 -translate-x-1/2 z-[100] px-6 py-3 flex items-center gap-8 transition-all duration-500 ${
        scrolled
          ? "bg-paper/70 backdrop-blur-xl border border-bordergrey shadow-lg rounded-[2rem]"
          : "bg-transparent rounded-[2rem]"
      }`}
    >
      <a
        href="/"
        className="font-bold text-lg lg:text-xl tracking-tight"
        style={{ color: scrolled ? "#111" : "#F5F3EE" }}
      >
        Digital<span className="text-signal">Forge</span>
      </a>

      <div className="hidden md:flex items-center gap-6">
        {["Services", "Process", "Pricing", "Contact"].map((item) => (
          <a
            key={item}
            href={`#${item.toLowerCase()}`}
            className="link-lift text-sm lg:text-base font-medium tracking-wide"
            style={{ color: scrolled ? "#111" : "#F5F3EE" }}
          >
            {item}
          </a>
        ))}
      </div>

      <a
        href="#contact"
        className="group btn-magnetic ml-2 hidden md:inline-flex items-center gap-2 bg-signal text-offwhite text-sm font-semibold px-5 py-2.5 rounded-[2rem] cursor-pointer"
      >
        <span className="btn-bg bg-black rounded-[2rem]" />
        <span className="relative z-10 flex items-center gap-2 transition-colors duration-300">
          Book a Call <ArrowRight size={14} />
        </span>
      </a>

      {/* Mobile menu toggle */}
      <button
        onClick={() => setMobileOpen(!mobileOpen)}
        className="md:hidden flex flex-col gap-[5px] p-1 cursor-pointer"
        aria-label="Toggle menu"
      >
        <span
          className={`w-5 h-[2px] transition-all duration-300 ${scrolled ? "bg-black" : "bg-offwhite"} ${mobileOpen ? "rotate-45 translate-y-[7px]" : ""}`}
        />
        <span
          className={`w-5 h-[2px] transition-all duration-300 ${scrolled ? "bg-black" : "bg-offwhite"} ${mobileOpen ? "opacity-0" : ""}`}
        />
        <span
          className={`w-5 h-[2px] transition-all duration-300 ${scrolled ? "bg-black" : "bg-offwhite"} ${mobileOpen ? "-rotate-45 -translate-y-[7px]" : ""}`}
        />
      </button>

      {/* Mobile menu dropdown */}
      {mobileOpen && (
        <div className="absolute top-full left-0 right-0 mt-2 bg-paper/95 backdrop-blur-xl border border-bordergrey rounded-[1.5rem] p-6 flex flex-col gap-4 md:hidden shadow-xl">
          {["Services", "Process", "Pricing", "Contact"].map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              onClick={() => setMobileOpen(false)}
              className="text-black text-sm font-medium tracking-wide py-1"
            >
              {item}
            </a>
          ))}
          <a
            href="#contact"
            onClick={() => setMobileOpen(false)}
            className="btn-magnetic inline-flex items-center justify-center gap-2 bg-signal text-offwhite text-sm font-semibold px-5 py-2.5 rounded-[2rem] cursor-pointer mt-2"
          >
            <span className="btn-bg bg-black rounded-[2rem]" />
            <span className="relative z-10 flex items-center gap-2">
              Book a Call <ArrowRight size={14} />
            </span>
          </a>
        </div>
      )}
    </nav>
  );
}

/* ─────────────────────────────────────────────
   HERO — "The Opening Shot"
   ───────────────────────────────────────────── */
function Hero() {
  const heroRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
      tl.from(".hero-tag", { y: 30, opacity: 0, duration: 0.8, delay: 0.3 })
        .from(".hero-line-1", { y: 50, opacity: 0, duration: 1 }, "-=0.4")
        .from(".hero-line-2", { y: 60, opacity: 0, duration: 1.1 }, "-=0.6")
        .from(".hero-desc", { y: 30, opacity: 0, duration: 0.8 }, "-=0.5")
        .from(".hero-cta", { y: 30, opacity: 0, duration: 0.8 }, "-=0.4")
        .from(
          ".hero-stats > div",
          { y: 20, opacity: 0, duration: 0.6, stagger: 0.08 },
          "-=0.3",
        );
    }, heroRef);
    return () => ctx.revert();
  }, []);

  return (
    <section
      id="hero"
      ref={heroRef}
      className="relative h-[100dvh] flex items-end overflow-hidden"
    >
      {/* Background */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1464618663641-bbdd760ae84a?w=1920&q=80')`,
        }}
      />
      <div className="hero-gradient absolute inset-0" />

      {/* Diagonal grid lines decoration */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `repeating-linear-gradient(45deg, #F5F3EE 0, #F5F3EE 1px, transparent 1px, transparent 80px)`,
        }}
      />

      {/* Content */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 md:px-12 pb-16 md:pb-24">
        <div className="hero-tag inline-flex items-center gap-2 bg-offwhite/10 backdrop-blur-sm border border-offwhite/20 rounded-full px-4 py-1.5 mb-8">
          <span className="w-2 h-2 bg-signal rounded-full pulse-dot" />
          <span className="text-offwhite/80 text-xs font-mono tracking-wider uppercase">
            Accepting New Projects
          </span>
        </div>

        <h1 className="hero-line-1 text-offwhite font-bold tracking-tight text-5xl md:text-7xl lg:text-8xl leading-[0.95]">
          Automate the
          <span className="hero-line-2 block font-serif italic text-signal text-6xl md:text-8xl lg:text-[10rem] leading-[0.9] mt-1">
            Future.
          </span>
        </h1>

        <p className="hero-desc text-offwhite/60 text-base md:text-lg max-w-xl mt-8 leading-relaxed font-light">
          We build AI-powered automation systems, high-performance websites,
          and native mobile apps that help businesses scale faster. No templates.
          No shortcuts. Only precision-engineered digital infrastructure.
        </p>

        <div className="hero-cta mt-10">
          <a
            href="#contact"
            className="group btn-magnetic inline-flex items-center gap-3 bg-signal text-offwhite font-semibold px-8 py-4 rounded-[2rem] text-lg cursor-pointer"
          >
            <span className="btn-bg bg-offwhite rounded-[2rem]" />
            <span className="relative z-10 flex items-center gap-3 transition-colors duration-300 group-hover:text-black">
              Book a Consultation <ArrowRight size={18} />
            </span>
          </a>
        </div>

        <div className="hero-stats flex gap-12 mt-14 border-t border-offwhite/10 pt-8">
          {[
            ["30+", "Projects Delivered"],
            ["5+", "Years of Experience"],
            ["100%", "Client Satisfaction"],
          ].map(([val, label]) => (
            <div key={label}>
              <span className="text-offwhite font-mono text-2xl md:text-3xl font-bold">
                {val}
              </span>
              <span className="block text-offwhite/40 text-xs font-mono mt-1 tracking-wider uppercase">
                {label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─────────────────────────────────────────────
   FEATURES — "Interactive Functional Artifacts"
   ───────────────────────────────────────────── */

/* Card 1 — Diagnostic Shuffler */
function DiagnosticShuffler() {
  const [cards, setCards] = useState([
    { label: "Conversion-First Architecture", color: "#E63B2E" },
    { label: "Performance Optimization", color: "#111111" },
    { label: "Responsive Precision", color: "#888880" },
  ]);

  useEffect(() => {
    const interval = setInterval(() => {
      setCards((prev) => {
        const next = [...prev];
        next.unshift(next.pop());
        return next;
      });
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="relative h-32 md:h-48 w-full">
      {cards.map((card, i) => (
        <div
          key={card.label}
          className="absolute left-0 right-0 mx-auto w-[85%] px-5 py-4 rounded-[1.5rem] border border-bordergrey bg-offwhite font-mono text-sm flex items-center gap-3"
          style={{
            top: `${i * 16}px`,
            zIndex: 3 - i,
            opacity: 1 - i * 0.2,
            transform: `scale(${1 - i * 0.04})`,
            transition: "all 0.6s cubic-bezier(0.34, 1.56, 0.64, 1)",
          }}
        >
          <span
            className="w-3 h-3 rounded-full flex-shrink-0"
            style={{ background: card.color }}
          />
          {card.label}
        </div>
      ))}
    </div>
  );
}

/* Card 2 — Telemetry Typewriter */
function TelemetryTypewriter() {
  const messages = [
    "> Scanning workflow: invoice_processing...",
    "> Bottleneck detected: manual data entry [3.2h/day]",
    "> Deploying automation: OCR + validation pipeline",
    "> Result: 94% time reduction. $48k/yr saved.",
    "> Scanning workflow: lead_qualification...",
    "> Deploying automation: AI scoring model",
    "> Result: 3.7x faster response. +41% conversion.",
  ];
  const [displayed, setDisplayed] = useState("");
  const [msgIdx, setMsgIdx] = useState(0);
  const [charIdx, setCharIdx] = useState(0);

  useEffect(() => {
    if (msgIdx >= messages.length) {
      const timeout = setTimeout(() => {
        setDisplayed("");
        setMsgIdx(0);
        setCharIdx(0);
      }, 2000);
      return () => clearTimeout(timeout);
    }

    if (charIdx <= messages[msgIdx].length) {
      const timeout = setTimeout(
        () => {
          setDisplayed((prev) => {
            const current = messages[msgIdx].slice(0, charIdx);
            const lines = prev.split("\n").filter(Boolean);
            if (charIdx === 0) lines.push("");
            lines[lines.length - 1] = current;
            return lines.join("\n");
          });
          setCharIdx((c) => c + 1);
        },
        30 + Math.random() * 20,
      );
      return () => clearTimeout(timeout);
    } else {
      const timeout = setTimeout(() => {
        setMsgIdx((m) => m + 1);
        setCharIdx(0);
      }, 800);
      return () => clearTimeout(timeout);
    }
  }, [msgIdx, charIdx]);

  return (
    <div className="bg-black rounded-[1.5rem] p-4 md:p-5 h-32 md:h-48 overflow-hidden font-mono text-xs leading-relaxed">
      <div className="flex items-center gap-2 mb-3">
        <span className="w-2 h-2 rounded-full bg-signal pulse-dot" />
        <span className="text-signal/80 uppercase tracking-widest text-[10px]">
          Live Feed
        </span>
      </div>
      <pre className="text-offwhite/70 whitespace-pre-wrap leading-relaxed">
        {displayed}
        <span className="cursor-blink text-signal">█</span>
      </pre>
    </div>
  );
}

/* Card 3 — Cursor Protocol Scheduler */
function CursorScheduler() {
  const days = ["S", "M", "T", "W", "T", "F", "S"];
  const [cursorPos, setCursorPos] = useState({ x: 0, y: 0, visible: false });
  const [activeDay, setActiveDay] = useState(-1);
  const [pressing, setPressing] = useState(false);
  const [saved, setSaved] = useState(false);
  const gridRef = useRef(null);

  useEffect(() => {
    const targetDay = 3; // Wednesday
    const sequence = async () => {
      await wait(1000);
      setCursorPos({ x: 20, y: 80, visible: true });
      await wait(600);

      // Move to target day
      setCursorPos({ x: 48 + targetDay * 36, y: 48, visible: true });
      await wait(500);

      // Click
      setPressing(true);
      await wait(200);
      setActiveDay(targetDay);
      setPressing(false);
      await wait(800);

      // Move to save button
      setCursorPos({ x: 120, y: 110, visible: true });
      await wait(400);
      setPressing(true);
      await wait(200);
      setSaved(true);
      setPressing(false);
      await wait(1500);

      // Fade out and reset
      setCursorPos((p) => ({ ...p, visible: false }));
      await wait(800);
      setActiveDay(-1);
      setSaved(false);
    };

    sequence();
    const interval = setInterval(sequence, 7000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div ref={gridRef} className="relative h-32 md:h-48 p-4 md:p-5">
      {/* Days grid */}
      <div className="flex gap-2 mb-4">
        {days.map((d, i) => (
          <div
            key={i}
            className={`w-9 h-9 rounded-xl flex items-center justify-center text-xs font-mono font-bold transition-all duration-300 ${
              i === activeDay
                ? "bg-signal text-offwhite scale-95"
                : "bg-offwhite border border-bordergrey text-grey"
            } ${pressing && i === activeDay ? "scale-[0.85]" : ""}`}
          >
            {d}
          </div>
        ))}
      </div>

      <div className="text-[10px] font-mono text-grey/60 mb-3 uppercase tracking-widest">
        AI deployment schedule
      </div>

      <button
        className={`px-5 py-2 rounded-[1rem] text-xs font-semibold transition-all duration-300 ${
          saved
            ? "bg-signal text-offwhite"
            : "bg-offwhite border border-bordergrey text-black"
        }`}
      >
        {saved ? "✓ Saved" : "Save Schedule"}
      </button>

      {/* Animated cursor */}
      {cursorPos.visible && (
        <svg
          className="absolute pointer-events-none transition-all duration-500 ease-out"
          style={{
            left: cursorPos.x,
            top: cursorPos.y,
            opacity: cursorPos.visible ? 1 : 0,
          }}
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
        >
          <path
            d="M5 3l14 8-6 2-4 6-4-16z"
            fill="#111"
            stroke="#111"
            strokeWidth="1"
          />
        </svg>
      )}
    </div>
  );
}

function Features() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".feature-card",
        { y: 60, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.9,
          stagger: 0.15,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 75%",
            toggleActions: "play none none none",
          },
        },
      );
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  const features = [
    {
      icon: <Bot size={20} />,
      title: "AI Automation",
      desc: "Custom AI agents, workflow automation, and intelligent systems that eliminate manual work and scale your operations.",
      component: <TelemetryTypewriter />,
    },
    {
      icon: <LayoutGrid size={20} />,
      title: "Web Applications",
      desc: "High-performance, conversion-focused web apps built for speed, scale, and seamless user experience.",
      component: <DiagnosticShuffler />,
    },
    {
      icon: <Smartphone size={20} />,
      title: "Mobile Apps",
      desc: "Native and cross-platform mobile applications that put your business in your customers' pockets.",
      component: <CursorScheduler />,
    },
  ];

  return (
    <section
      id="services"
      ref={sectionRef}
      className="py-16 md:py-36 px-6 md:px-12 max-w-7xl mx-auto"
    >
      <div className="flex items-center gap-3 mb-4">
        <span className="w-8 h-[2px] bg-signal" />
        <span className="text-xs font-mono text-grey uppercase tracking-widest">
          What We Build
        </span>
      </div>
      <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-8 md:mb-16">
        AI-first solutions,
        <br />
        <span className="font-serif italic text-signal">
          built to compound.
        </span>
      </h2>

      <div className="grid md:grid-cols-3 gap-4 md:gap-6">
        {features.map((f, i) => (
          <div
            key={i}
            className="feature-card bg-white border border-bordergrey rounded-[1.5rem] md:rounded-[2rem] p-5 md:p-8 flex flex-col shadow-[0_4px_24px_rgba(0,0,0,0.08)] hover:shadow-[0_12px_40px_rgba(0,0,0,0.12)] transition-all duration-500 hover:-translate-y-1"
          >
            <div className="flex items-center gap-3 mb-2">
              <span className="text-signal">{f.icon}</span>
              <span className="text-[10px] font-mono text-grey uppercase tracking-widest">
                0{i + 1}
              </span>
            </div>
            <h3 className="text-xl font-bold tracking-tight mt-3 mb-2">
              {f.title}
            </h3>
            <p className="text-grey text-sm leading-relaxed mb-6">{f.desc}</p>
            <div className="mt-auto">{f.component}</div>
          </div>
        ))}
      </div>
    </section>
  );
}

/* ─────────────────────────────────────────────
   PHILOSOPHY — "The Manifesto"
   ───────────────────────────────────────────── */
function Philosophy() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".phil-line", {
        y: 40,
        opacity: 0,
        duration: 0.8,
        stagger: 0.08,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 65%",
        },
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative py-28 md:py-40 px-6 md:px-12 bg-black overflow-hidden"
    >
      {/* Parallax texture */}
      <div
        className="absolute inset-0 bg-cover bg-center opacity-[0.06]"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1518893063132-36e46dbe2428?w=1920&q=80')`,
        }}
      />

      {/* Grid decoration */}
      <div
        className="absolute inset-0 opacity-[0.02]"
        style={{
          backgroundImage: `
          linear-gradient(#F5F3EE 1px, transparent 1px),
          linear-gradient(90deg, #F5F3EE 1px, transparent 1px)
        `,
          backgroundSize: "60px 60px",
        }}
      />

      <div className="relative z-10 max-w-5xl mx-auto">
        <p className="phil-line text-offwhite/40 text-lg md:text-2xl font-light leading-relaxed mb-8">
          Most agencies ship static websites and call it a day. They don't
          touch automation. They don't think in systems. That's not us.
        </p>
        <h2 className="text-offwhite text-3xl md:text-5xl lg:text-6xl font-bold tracking-tight leading-[1.1]">
          <span className="phil-line block mb-4">We build AI systems</span>
          <span className="phil-line block font-serif italic text-5xl md:text-7xl lg:text-8xl leading-[0.95] text-signal">
            that work for you
          </span>
          <span className="phil-line block mt-2">around the clock.</span>
        </h2>

        <p className="phil-line text-offwhite/30 text-sm md:text-base font-mono mt-12 max-w-2xl leading-relaxed">
          From intelligent automation to web and mobile apps — every system we
          build is engineered to save time, cut costs, and scale without limits.
        </p>
      </div>
    </section>
  );
}

/* ─────────────────────────────────────────────
   PROTOCOL — "Sticky Stacking Archive"
   ───────────────────────────────────────────── */

function RotatingGeometry() {
  return (
    <svg className="w-32 h-32" viewBox="0 0 120 120">
      <g
        style={{
          animation: "spin 20s linear infinite",
          transformOrigin: "60px 60px",
        }}
      >
        <circle
          cx="60"
          cy="60"
          r="40"
          fill="none"
          stroke="#E63B2E"
          strokeWidth="1.5"
        />
        <circle
          cx="60"
          cy="60"
          r="30"
          fill="none"
          stroke="#E63B2E"
          strokeWidth="1"
        />
        <circle
          cx="60"
          cy="60"
          r="20"
          fill="none"
          stroke="#E63B2E"
          strokeWidth="1"
        />
        <circle
          cx="60"
          cy="60"
          r="10"
          fill="none"
          stroke="#E63B2E"
          strokeWidth="0.5"
        />
        <line
          x1="20"
          y1="60"
          x2="100"
          y2="60"
          stroke="#E63B2E"
          strokeWidth="0.8"
        />
        <line
          x1="60"
          y1="20"
          x2="60"
          y2="100"
          stroke="#E63B2E"
          strokeWidth="0.8"
        />
        <line
          x1="32"
          y1="32"
          x2="88"
          y2="88"
          stroke="#E63B2E"
          strokeWidth="0.5"
        />
        <line
          x1="88"
          y1="32"
          x2="32"
          y2="88"
          stroke="#E63B2E"
          strokeWidth="0.5"
        />
      </g>
      <style>{`@keyframes spin { to { transform: rotate(360deg) } }`}</style>
    </svg>
  );
}

function ScanningGrid() {
  return (
    <svg className="w-32 h-32" viewBox="0 0 120 120">
      {Array.from({ length: 8 }).map((_, r) =>
        Array.from({ length: 8 }).map((_, c) => (
          <circle
            key={`${r}-${c}`}
            cx={15 + c * 13}
            cy={15 + r * 13}
            r="2"
            fill="#E63B2E"
            opacity="0.6"
          />
        )),
      )}
      <rect x="0" y="0" width="120" height="3" fill="#E63B2E" opacity="0.8">
        <animateTransform
          attributeName="transform"
          type="translate"
          values="0,0;0,120;0,0"
          dur="4s"
          repeatCount="indefinite"
        />
      </rect>
    </svg>
  );
}

function PulsingWaveform() {
  return (
    <svg className="w-32 h-32" viewBox="0 0 120 60">
      <path
        d="M0,30 Q10,10 20,30 Q30,50 40,30 Q50,10 60,30 Q70,50 80,30 Q90,10 100,30 Q110,50 120,30"
        fill="none"
        stroke="#E63B2E"
        strokeWidth="2"
        strokeDasharray="300"
        strokeDashoffset="300"
      >
        <animate
          attributeName="stroke-dashoffset"
          values="300;0;300"
          dur="3s"
          repeatCount="indefinite"
        />
      </path>
    </svg>
  );
}

function Protocol() {
  const sectionRef = useRef(null);

  const steps = [
    {
      num: "01",
      title: "Diagnose",
      desc: "We audit your workflows, systems, and digital presence to identify where AI automation, web, and mobile solutions can drive the biggest impact.",
      visual: <RotatingGeometry />,
    },
    {
      num: "02",
      title: "Architect",
      desc: "We design the blueprint: AI automation pipelines, app architecture, and integration points. Every component engineered to compound results over time.",
      visual: <ScanningGrid />,
    },
    {
      num: "03",
      title: "Deploy",
      desc: "We build, test, and launch. High-performance code, real-time monitoring, and zero-downtime deployment. Then we measure, iterate, and scale.",
      visual: <PulsingWaveform />,
    },
  ];

  useEffect(() => {
    const ctx = gsap.context(() => {
      const cards = gsap.utils.toArray(".protocol-card");
      cards.forEach((card, i) => {
        if (i === cards.length - 1) return;

        const nextCard = cards[i + 1];
        ScrollTrigger.create({
          trigger: nextCard,
          start: "top bottom",
          end: "top 15%",
          onUpdate: (self) => {
            gsap.to(card.querySelector(".protocol-inner"), {
              scale: 1 - self.progress * 0.08,
              filter: `blur(${self.progress * 8}px)`,
              opacity: 1 - self.progress * 0.5,
              duration: 0.1,
              overwrite: true,
            });
          },
        });
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section
      id="process"
      ref={sectionRef}
      className="py-24 md:py-36 relative z-10"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 mb-16">
        <div className="flex items-center gap-3 mb-4">
          <span className="w-8 h-[2px] bg-signal" />
          <span className="text-xs font-mono text-grey uppercase tracking-widest">
            Our Process
          </span>
        </div>
        <h2 className="text-4xl md:text-5xl font-bold tracking-tight">
          Three phases.
          <br />
          <span className="font-serif italic text-signal">Zero guesswork.</span>
        </h2>
      </div>

      {steps.map((step, i) => (
        <div
          key={step.num}
          className="protocol-card sticky top-0 min-h-screen md:h-screen"
          style={{ zIndex: i + 1 }}
        >
          <div
            className="protocol-inner h-full flex items-center px-6 py-16 md:py-0 md:px-20 lg:px-32"
            style={{
              background: i === 0 ? "#E8E4DD" : i === 1 ? "#D1CDC6" : "#111111",
            }}
          >
            <div className="max-w-7xl mx-auto w-full flex flex-col md:flex-row items-start md:items-center gap-8 md:gap-12">
              <div className="flex-1">
                <span
                  className={`font-mono text-sm tracking-widest ${i === 2 ? "text-signal" : "text-black/50"}`}
                >
                  {step.num}
                </span>
                <h3
                  className={`text-4xl md:text-7xl font-bold tracking-tight mt-4 mb-6 ${i === 2 ? "text-offwhite" : ""}`}
                >
                  {step.title}
                </h3>
                <p
                  className={`text-base md:text-lg leading-relaxed max-w-lg ${i === 2 ? "text-offwhite/60" : "text-grey"}`}
                >
                  {step.desc}
                </p>
              </div>
              <div
                className={`flex-shrink-0 w-40 h-40 md:w-56 md:h-56 rounded-[2rem] border flex items-center justify-center ${i === 2 ? "bg-[#0A0A0A] border-offwhite/10" : "bg-offwhite border-bordergrey"}`}
              >
                {step.visual}
              </div>
            </div>
          </div>
        </div>
      ))}
    </section>
  );
}

/* ─────────────────────────────────────────────
   PRICING — Consultation-Based
   ───────────────────────────────────────────── */
function Pricing() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".pricing-reveal", {
        y: 50,
        opacity: 0,
        duration: 0.9,
        stagger: 0.1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 70%",
        },
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section
      id="pricing"
      ref={sectionRef}
      className="relative z-20 py-24 md:py-36 px-6 md:px-12"
    >
      <div className="max-w-[700px] mx-auto text-center">
        <div className="pricing-reveal flex items-center justify-center gap-3 mb-4">
          <span className="w-8 h-[2px] bg-signal" />
          <span className="text-xs font-mono text-grey uppercase tracking-widest">
            Investment
          </span>
          <span className="w-8 h-[2px] bg-signal" />
        </div>

        <h2 className="pricing-reveal text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight mb-6">
          Choose your{" "}
          <span className="font-serif italic text-signal">trajectory.</span>
        </h2>

        <p className="pricing-reveal text-grey text-lg md:text-xl leading-relaxed mb-10">
          Whether it's an AI automation system, a web app, or a mobile app —
          your solution should fit your business, not the other way around.
        </p>

        <div className="pricing-reveal text-grey/80 text-base md:text-lg leading-[1.85] mb-12 max-w-xl mx-auto">
          <p className="mb-4">
            We don't believe in one-size-fits-all packages.
          </p>
          <p className="mb-4">
            Every project is scoped around your automation needs, app
            requirements, and growth objectives.
          </p>
          <p>
            Book a consultation and we'll walk through your goals, timeline, and
            provide a tailored estimate.
          </p>
        </div>

        <div className="pricing-reveal">
          <a
            href="#contact"
            className="group btn-magnetic inline-flex items-center gap-3 bg-signal text-offwhite font-semibold px-10 py-4 rounded-[2rem] text-lg cursor-pointer"
          >
            <span className="btn-bg bg-black rounded-[2rem]" />
            <span className="relative z-10 flex items-center gap-3 transition-colors duration-300">
              Book a Consultation <ArrowRight size={18} />
            </span>
          </a>
        </div>

        <p className="pricing-reveal text-grey/50 text-xs font-mono tracking-wider uppercase mt-6">
          Consultation typically takes 20–30 minutes.
        </p>
      </div>
    </section>
  );
}

/* ─────────────────────────────────────────────
   FOOTER
   ───────────────────────────────────────────── */
function Footer() {
  return (
    <footer
      id="contact"
      className="bg-charcoal text-offwhite rounded-t-none md:rounded-t-[4rem] mt-12"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 py-20 md:py-28">
        <div className="grid md:grid-cols-4 gap-12 mb-16">
          {/* Brand */}
          <div className="md:col-span-2">
            <h3 className="text-3xl font-bold tracking-tight mb-3">
              Digital<span className="text-signal">Forge</span>
            </h3>
            <p className="text-offwhite/60 text-sm leading-relaxed max-w-sm">
              AI automation, web apps, and mobile apps — precision-engineered
              systems that help businesses scale faster.
            </p>
            <a
              href="mailto:meet.digitalforge@gmail.com"
              className="group btn-magnetic inline-flex items-center gap-2 bg-signal text-offwhite font-semibold px-6 py-3 rounded-[2rem] text-sm mt-8 cursor-pointer"
            >
              <span className="btn-bg bg-offwhite rounded-[2rem]" />
              <span className="relative z-10 flex items-center gap-2 transition-colors duration-300 group-hover:text-black">
                Book a Consultation <ArrowRight size={14} />
              </span>
            </a>
          </div>

          {/* Navigation */}
          <div>
            <span className="text-xs font-mono text-offwhite/50 uppercase tracking-widest mb-4 block">
              Navigate
            </span>
            {["Services", "Process", "Pricing", "Contact"].map((link) => (
              <a
                key={link}
                href={`#${link.toLowerCase()}`}
                className="link-lift block text-offwhite/60 hover:text-offwhite text-sm py-1.5 transition-colors"
              >
                {link}
              </a>
            ))}
          </div>

          {/* Legal */}
          <div>
            <span className="text-xs font-mono text-offwhite/50 uppercase tracking-widest mb-4 block">
              Legal
            </span>
            {[
              ["Privacy Policy", "/privacy"],
              ["Terms of Service", "/terms"],
              ["Cookie Policy", "/cookies"],
            ].map(([label, to]) => (
              <Link
                key={label}
                to={to}
                className="link-lift block text-offwhite/60 hover:text-offwhite text-sm py-1.5 transition-colors"
              >
                {label}
              </Link>
            ))}
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-offwhite/10 pt-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <span className="text-offwhite/50 text-xs font-mono">
            © 2026 DigitalForge. All rights reserved.
          </span>
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-green-500 pulse-dot" />
            <span className="text-offwhite/60 text-xs font-mono tracking-wider">
              System Operational
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}

/* ─────────────────────────────────────────────
   HELPERS
   ───────────────────────────────────────────── */
function wait(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

/* ─────────────────────────────────────────────
   APP
   ───────────────────────────────────────────── */
/* ─────────────────────────────────────────────
   SCROLL TRANSITION — Hero to Features reveal
   ───────────────────────────────────────────── */
function ScrollRevealZone() {
  const zoneRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Fade-scale the transition wrapper as user scrolls from hero
      gsap.fromTo(
        ".scroll-reveal-content",
        { opacity: 0, y: 80, scale: 0.97 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          ease: "power2.out",
          scrollTrigger: {
            trigger: zoneRef.current,
            start: "top 85%",
            end: "top 25%",
            scrub: 0.8,
          },
        },
      );

      // Horizontal line wipe decoration
      gsap.fromTo(
        ".scroll-wipe-line",
        { scaleX: 0 },
        {
          scaleX: 1,
          ease: "none",
          scrollTrigger: {
            trigger: zoneRef.current,
            start: "top 90%",
            end: "top 40%",
            scrub: 0.6,
          },
        },
      );
    }, zoneRef);
    return () => ctx.revert();
  }, []);

  return (
    <div ref={zoneRef} className="relative">
      {/* Decorative wipe line */}
      <div className="absolute top-0 left-6 right-6 md:left-12 md:right-12 h-[1px] overflow-hidden">
        <div className="scroll-wipe-line h-full bg-bordergrey origin-left" />
      </div>
      <div className="scroll-reveal-content">
        <Features />
        <Philosophy />
      </div>
    </div>
  );
}

export default function App() {
  return (
    <>
      <Navbar />
      <Hero />
      <ScrollRevealZone />
      <Protocol />
      <div className="relative z-20 bg-[#F7F5F0]">
        <Pricing />
        <Footer />
      </div>
    </>
  );
}
