import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import lukaImg from "../assets/TeamImgs/Luka2.png";
import josipImg from "../assets/TeamImgs/Josip2.png";
import franeImg from "../assets/TeamImgs/Frane2.png";
import {
  ArrowRight,
  AlertTriangle,
  Gauge,
  ShieldAlert,
  TrendingUp,
  Search,
  Wrench,
  Rocket,
} from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

/* ─────────────────────────────────────────────
   NAVBAR — Rebuild variant
   ───────────────────────────────────────────── */
function Navbar() {
  const navRef = useRef(null);

  useEffect(() => {
    gsap.fromTo(
      navRef.current,
      { y: -60, opacity: 0 },
      { y: 0, opacity: 1, duration: 1, delay: 1.6, ease: "power3.out" },
    );
  }, []);

  return (
    <nav
      ref={navRef}
      style={{ opacity: 0, transform: "translateY(-60px)" }}
      className="fixed top-4 left-1/2 -translate-x-1/2 z-[100] px-6 py-3 flex items-center gap-8 bg-paper/70 backdrop-blur-xl border border-bordergrey shadow-lg rounded-[2rem]"
    >
      <Link
        to="/"
        className="font-bold text-lg lg:text-xl tracking-tight text-black"
      >
        Digital<span className="text-signal">Forge</span>
      </Link>

      <div className="hidden md:flex items-center gap-6">
        {[
          ["Problem", "#problem"],
          ["Process", "#process"],
          ["Pricing", "#pricing"],
          ["Team", "#team"],
        ].map(([label, href]) => (
          <a
            key={label}
            href={href}
            className="link-lift text-sm lg:text-base font-medium tracking-wide text-black"
          >
            {label}
          </a>
        ))}
      </div>

      <a
        href="#contact"
        className="group btn-magnetic ml-2 hidden md:inline-flex items-center gap-2 bg-signal text-offwhite text-sm font-semibold px-5 py-2.5 rounded-[2rem] cursor-pointer"
      >
        <span className="btn-bg bg-black rounded-[2rem]" />
        <span className="relative z-10 flex items-center gap-2 transition-colors duration-300">
          Get a Free Audit <ArrowRight size={14} />
        </span>
      </a>
    </nav>
  );
}

/* ─────────────────────────────────────────────
   HERO — with drifting grid + scan line
   ───────────────────────────────────────────── */
function Hero() {
  const heroRef = useRef(null);
  const gridRef = useRef(null);
  const scanRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Slow-drift the grid background
      gsap.to(gridRef.current, {
        backgroundPosition: "60px 60px",
        duration: 20,
        repeat: -1,
        ease: "none",
      });

      // Scan line sweeping down
      gsap.to(scanRef.current, {
        y: "100vh",
        duration: 4,
        repeat: -1,
        ease: "none",
        delay: 2,
      });

      // Main content timeline
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
      tl.from(".rb-tag", { y: 30, opacity: 0, duration: 0.8, delay: 0.3 })
        .from(
          ".rb-h1-1",
          { y: 60, opacity: 0, clipPath: "inset(0 0 100% 0)", duration: 1.2 },
          "-=0.3",
        )
        .from(
          ".rb-h1-2",
          { y: 60, opacity: 0, clipPath: "inset(0 0 100% 0)", duration: 1.2 },
          "-=0.7",
        )
        .from(".rb-desc", { y: 30, opacity: 0, duration: 0.8 }, "-=0.5")
        .from(".rb-cta", { scale: 0.9, opacity: 0, duration: 0.8 }, "-=0.4")
        .from(
          ".rb-stat-line",
          { scaleX: 0, transformOrigin: "left", duration: 1 },
          "-=0.4",
        )
        .from(
          ".rb-stats > div",
          { y: 20, opacity: 0, duration: 0.6, stagger: 0.1 },
          "-=0.5",
        );

      // Parallax on scroll
      gsap.to(".rb-hero-content", {
        y: -80,
        opacity: 0.3,
        ease: "none",
        scrollTrigger: {
          trigger: heroRef.current,
          start: "top top",
          end: "bottom top",
          scrub: 0.5,
        },
      });
    }, heroRef);
    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={heroRef}
      className="relative min-h-[100dvh] flex items-end overflow-hidden"
    >
      {/* Background */}
      <div className="absolute inset-0 bg-black" />
      <div
        ref={gridRef}
        className="absolute inset-0 opacity-[0.07]"
        style={{
          backgroundImage: `
            linear-gradient(#E63B2E 1px, transparent 1px),
            linear-gradient(90deg, #E63B2E 1px, transparent 1px)
          `,
          backgroundSize: "60px 60px",
          backgroundPosition: "0px 0px",
        }}
      />

      {/* Scan line */}
      <div
        ref={scanRef}
        className="absolute left-0 right-0 h-[2px] z-[5] pointer-events-none"
        style={{
          background:
            "linear-gradient(90deg, transparent 0%, #E63B2E 30%, #E63B2E 70%, transparent 100%)",
          opacity: 0.15,
          boxShadow: "0 0 20px 4px rgba(230,59,46,0.15)",
        }}
      />

      {/* Radial glow behind headline */}
      <div
        className="absolute top-1/2 left-1/4 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full pointer-events-none"
        style={{
          background:
            "radial-gradient(circle, rgba(230,59,46,0.08) 0%, transparent 70%)",
        }}
      />

      {/* Content */}
      <div className="rb-hero-content relative z-10 w-full max-w-7xl mx-auto px-6 md:px-12 pb-16 md:pb-24">
        <div className="rb-tag inline-flex items-center gap-2 bg-offwhite/10 backdrop-blur-sm border border-offwhite/20 rounded-full px-4 py-1.5 mb-8 mt-32">
          <span className="w-2 h-2 bg-signal rounded-full pulse-dot" />
          <span className="text-offwhite/80 text-xs font-mono tracking-wider uppercase">
            Vibe-Coded App Rescue
          </span>
        </div>

        <h1 className="rb-h1-1 text-offwhite font-bold tracking-tight text-3xl md:text-5xl lg:text-6xl leading-[0.95] max-w-3xl">
          Your AI-built app got traction.
          <span className="rb-h1-2 block font-serif italic text-signal text-4xl md:text-6xl lg:text-7xl leading-[0.9] mt-2">
            Now it needs real engineering.
          </span>
        </h1>

        <p className="rb-desc text-offwhite/60 text-base md:text-lg max-w-xl mt-8 leading-relaxed font-light">
          We audit, stabilize, and restructure AI-generated codebases — so you
          can keep shipping while your tech catches up.
        </p>

        <div className="rb-cta mt-10">
          <a
            href="#contact"
            className="group btn-magnetic inline-flex items-center gap-3 bg-signal text-offwhite font-semibold px-8 py-4 rounded-[2rem] text-lg cursor-pointer"
          >
            <span className="btn-bg bg-offwhite rounded-[2rem]" />
            <span className="relative z-10 flex items-center gap-3 transition-colors duration-300 group-hover:text-black">
              Tell Us About Your App <ArrowRight size={18} />
            </span>
          </a>
        </div>

        <div className="rb-stat-line h-[1px] bg-offwhite/10 mt-14 mb-8" />
        <div className="rb-stats flex flex-wrap gap-8 md:gap-12">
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
   SCROLL WIPE TRANSITION
   ───────────────────────────────────────────── */
function SectionWipe() {
  const ref = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".section-wipe-line",
        { scaleX: 0 },
        {
          scaleX: 1,
          ease: "none",
          scrollTrigger: {
            trigger: ref.current,
            start: "top 90%",
            end: "top 50%",
            scrub: 0.6,
          },
        },
      );
    }, ref);
    return () => ctx.revert();
  }, []);

  return (
    <div ref={ref} className="max-w-7xl mx-auto px-6 md:px-12">
      <div className="h-[1px] overflow-hidden">
        <div className="section-wipe-line h-full bg-bordergrey origin-left" />
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────────
   PAIN POINTS — "Sound Familiar?"
   ───────────────────────────────────────────── */
function PainPoints() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Section heading slide-in
      gsap.from(".pain-heading", {
        x: -60,
        opacity: 0,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 75%",
        },
      });

      // Sub-label wipe
      gsap.from(".pain-label-line", {
        scaleX: 0,
        transformOrigin: "left",
        duration: 0.8,
        ease: "power2.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 75%",
        },
      });

      // Cards: staggered with slight rotation
      gsap.fromTo(
        ".pain-card",
        { y: 80, opacity: 0, rotateX: 8 },
        {
          y: 0,
          opacity: 1,
          rotateX: 0,
          duration: 1,
          stagger: 0.12,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".pain-grid",
            start: "top 80%",
          },
        },
      );

      // Icon pulse on each card entrance
      gsap.fromTo(
        ".pain-icon",
        { scale: 0, rotation: -90 },
        {
          scale: 1,
          rotation: 0,
          duration: 0.6,
          stagger: 0.12,
          delay: 0.3,
          ease: "back.out(2)",
          scrollTrigger: {
            trigger: ".pain-grid",
            start: "top 80%",
          },
        },
      );
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  const pains = [
    {
      icon: <AlertTriangle size={22} />,
      title: "Every new feature breaks something else",
      desc: "AI-generated code often lacks proper architecture. Components are tightly coupled, state is scattered, and changes cascade unpredictably through the codebase.",
    },
    {
      icon: <Gauge size={22} />,
      title: "Your app is slow and you don't know why",
      desc: "Bloated bundles, unoptimized images, redundant API calls, missing caching — performance issues pile up fast in AI-scaffolded codebases.",
    },
    {
      icon: <ShieldAlert size={22} />,
      title: "You're afraid to deploy",
      desc: "No tests, no CI/CD pipeline, no staging environment. Every deployment is a coin flip that could take your production app down.",
    },
    {
      icon: <TrendingUp size={22} />,
      title: "You got funded, but investors want you to 'fix the tech'",
      desc: "You've proven product-market fit. Congratulations. Now the board wants to know your technical debt won't sink the ship at scale.",
    },
  ];

  return (
    <section
      id="problem"
      ref={sectionRef}
      className="py-24 md:py-36 px-6 md:px-12 max-w-7xl mx-auto"
      style={{ perspective: "1200px" }}
    >
      <div className="pain-heading">
        <div className="flex items-center gap-3 mb-4">
          <span className="pain-label-line w-8 h-[2px] bg-signal" />
          <span className="text-xs font-mono text-grey uppercase tracking-widest">
            Sound Familiar?
          </span>
        </div>
        <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-6 max-w-2xl">
          AI tools got you here.
          <br />
          <span className="font-serif italic text-signal">
            They can't take you further.
          </span>
        </h2>
        <p className="text-grey text-base md:text-lg leading-relaxed max-w-2xl mb-12 md:mb-16">
          Lovable, Bolt, Cursor, and v0 are incredible for prototyping. But the
          code they generate wasn't designed to scale, maintain, or survive a
          growing team. If any of these sound like your situation — we can help.
        </p>
      </div>

      <div className="pain-grid grid md:grid-cols-2 gap-4 md:gap-6">
        {pains.map((p, i) => (
          <div
            key={i}
            className="pain-card bg-white border border-bordergrey rounded-[1.5rem] md:rounded-[2rem] p-6 md:p-8 shadow-[0_4px_24px_rgba(0,0,0,0.06)] hover:shadow-[0_12px_40px_rgba(0,0,0,0.10)] transition-all duration-500 hover:-translate-y-1"
          >
            <div className="flex items-center gap-3 mb-4">
              <span className="pain-icon text-signal">{p.icon}</span>
              <span className="text-[10px] font-mono text-grey uppercase tracking-widest">
                0{i + 1}
              </span>
            </div>
            <h3 className="text-lg md:text-xl font-bold tracking-tight mb-3">
              {p.title}
            </h3>
            <p className="text-grey text-sm leading-relaxed">{p.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

/* ─────────────────────────────────────────────
   MANIFESTO — "We don't rewrite. We rescue."
   ───────────────────────────────────────────── */
function Manifesto() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Horizontal lines expanding from center
      gsap.fromTo(
        ".mani-deco-line",
        { scaleX: 0 },
        {
          scaleX: 1,
          duration: 1.2,
          stagger: 0.15,
          ease: "power2.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 65%",
          },
        },
      );

      // Text reveal with clip-path sliding up
      gsap.from(".mani-line", {
        y: 50,
        opacity: 0,
        clipPath: "inset(0 0 100% 0)",
        duration: 1,
        stagger: 0.12,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 65%",
        },
      });

      // Rescue text: scale pop
      gsap.from(".mani-rescue", {
        scale: 0.8,
        opacity: 0,
        duration: 1.2,
        delay: 0.4,
        ease: "elastic.out(1, 0.6)",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 65%",
        },
      });

      // Background grid parallax
      gsap.to(".mani-grid-bg", {
        backgroundPosition: "30px 30px",
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top bottom",
          end: "bottom top",
          scrub: 1,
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
      <div
        className="mani-grid-bg absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `
            linear-gradient(#F5F3EE 1px, transparent 1px),
            linear-gradient(90deg, #F5F3EE 1px, transparent 1px)
          `,
          backgroundSize: "60px 60px",
        }}
      />

      {/* Decorative horizontal lines */}
      <div className="absolute top-1/3 left-0 right-0 flex flex-col gap-16 pointer-events-none opacity-[0.06]">
        <div className="mani-deco-line h-[1px] bg-offwhite origin-center" />
        <div className="mani-deco-line h-[1px] bg-offwhite origin-center" />
        <div className="mani-deco-line h-[1px] bg-offwhite origin-center" />
      </div>

      <div className="relative z-10 max-w-3xl mx-auto text-center">
        <p className="mani-line text-offwhite/40 text-base md:text-lg font-light leading-relaxed mb-6">
          Most agencies say start over. That costs months, momentum, and money.
        </p>
        <h2 className="text-offwhite text-2xl md:text-4xl lg:text-5xl font-bold tracking-tight leading-[1.15]">
          <span className="mani-line block mb-2">We don't rewrite.</span>
          <span className="mani-rescue block font-serif italic text-3xl md:text-5xl lg:text-6xl leading-[0.95] text-signal">
            We rescue.
          </span>
        </h2>

        <p className="mani-line text-offwhite/30 text-sm font-mono mt-10 max-w-xl mx-auto leading-relaxed">
          We fix incrementally, never stop you from shipping. Your app keeps
          running. Your codebase gets stronger, sprint by sprint.
        </p>
      </div>
    </section>
  );
}

/* ─────────────────────────────────────────────
   PROCESS — with connecting progress line
   ───────────────────────────────────────────── */
function Process() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Heading
      gsap.from(".process-heading", {
        x: -60,
        opacity: 0,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 70%",
        },
      });

      // Cards slide up with stagger
      gsap.fromTo(
        ".process-card",
        { y: 80, opacity: 0, scale: 0.95 },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          duration: 1,
          stagger: 0.2,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".process-grid",
            start: "top 75%",
          },
        },
      );

      // Connecting line between cards grows
      gsap.fromTo(
        ".process-connector",
        { scaleX: 0 },
        {
          scaleX: 1,
          duration: 1.5,
          ease: "power2.out",
          scrollTrigger: {
            trigger: ".process-grid",
            start: "top 70%",
          },
        },
      );

      // Step numbers count up
      gsap.from(".process-num", {
        textContent: "00",
        duration: 0.8,
        stagger: 0.2,
        delay: 0.3,
        snap: { textContent: 1 },
        ease: "power2.out",
        scrollTrigger: {
          trigger: ".process-grid",
          start: "top 75%",
        },
      });

      // Icons spin in
      gsap.from(".process-icon", {
        rotation: -180,
        scale: 0,
        duration: 0.8,
        stagger: 0.2,
        delay: 0.2,
        ease: "back.out(2)",
        scrollTrigger: {
          trigger: ".process-grid",
          start: "top 75%",
        },
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  const steps = [
    {
      icon: <Search size={24} />,
      num: "01",
      title: "Audit first, always",
      desc: "Full codebase assessment — architecture analysis, dependency review, performance audit, security scan, and code quality evaluation. You get a prioritized roadmap and risk report within 3–5 days.",
    },
    {
      icon: <Wrench size={24} />,
      num: "02",
      title: "Fix while you ship",
      desc: "We refactor incrementally alongside your feature development. No freeze. No big-bang rewrite. Architecture decisions, code reviews, performance optimization, and CI/CD setup — all happening in parallel.",
    },
    {
      icon: <Rocket size={24} />,
      num: "03",
      title: "Scale when you're ready",
      desc: "Once the foundation is solid, we help you scale — from a single architect overseeing quality to a dedicated team handling full-stack coverage and iterative migration.",
    },
  ];

  return (
    <section
      id="process"
      ref={sectionRef}
      className="py-24 md:py-36 px-6 md:px-12 max-w-7xl mx-auto"
    >
      <div className="process-heading">
        <div className="flex items-center gap-3 mb-4">
          <span className="w-8 h-[2px] bg-signal" />
          <span className="text-xs font-mono text-grey uppercase tracking-widest">
            How It Works
          </span>
        </div>
        <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-12 md:mb-16">
          Three phases.
          <br />
          <span className="font-serif italic text-signal">
            Never stop shipping.
          </span>
        </h2>
      </div>

      {/* Connecting line (desktop) */}
      <div className="hidden md:block relative mb-[-2rem]">
        <div className="process-connector absolute top-0 left-[16.66%] right-[16.66%] h-[2px] bg-gradient-to-r from-signal/0 via-signal/40 to-signal/0 origin-left" />
      </div>

      <div className="process-grid grid md:grid-cols-3 gap-4 md:gap-6">
        {steps.map((s) => (
          <div
            key={s.num}
            className="process-card bg-white border border-bordergrey rounded-[1.5rem] md:rounded-[2rem] p-6 md:p-8 flex flex-col shadow-[0_4px_24px_rgba(0,0,0,0.06)] hover:shadow-[0_12px_40px_rgba(0,0,0,0.10)] transition-all duration-500 hover:-translate-y-1"
          >
            <div className="flex items-center gap-3 mb-4">
              <span className="process-icon text-signal">{s.icon}</span>
              <span className="process-num text-[10px] font-mono text-grey uppercase tracking-widest">
                {s.num}
              </span>
            </div>
            <h3 className="text-xl font-bold tracking-tight mb-3">{s.title}</h3>
            <p className="text-grey text-sm leading-relaxed">{s.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

/* ─────────────────────────────────────────────
   PRICING — with highlighted card pop
   ───────────────────────────────────────────── */
function Pricing() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Heading
      gsap.from(".pricing-heading", {
        x: -60,
        opacity: 0,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 70%",
        },
      });

      // Side cards
      gsap.fromTo(
        ".tier-card-side",
        { y: 80, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1,
          stagger: 0.15,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".tier-grid",
            start: "top 75%",
          },
        },
      );

      // Highlighted center card: scale pop
      gsap.fromTo(
        ".tier-card-highlight",
        { y: 100, opacity: 0, scale: 0.9 },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          duration: 1.2,
          delay: 0.2,
          ease: "elastic.out(1, 0.7)",
          scrollTrigger: {
            trigger: ".tier-grid",
            start: "top 75%",
          },
        },
      );

      // Feature lists stagger in
      gsap.from(".tier-feature", {
        x: -20,
        opacity: 0,
        duration: 0.4,
        stagger: 0.04,
        ease: "power2.out",
        scrollTrigger: {
          trigger: ".tier-grid",
          start: "top 65%",
        },
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  const tiers = [
    {
      label: "Starter",
      title: "Codebase Audit",
      price: "$500 – $800",
      timeline: "3–5 days",
      features: [
        "Architecture analysis",
        "Dependency review",
        "Performance audit",
        "Security assessment",
        "Code quality evaluation",
        "Prioritized roadmap",
        "Risk report",
      ],
      cta: "Book an Audit",
      highlight: false,
    },
    {
      label: "Growth",
      title: "Ongoing Architecture",
      price: "$2,000 – $4,000/mo",
      timeline: "10–20 hrs/week",
      features: [
        "Everything in Audit",
        "Architecture decisions",
        "Code reviews",
        "Incremental refactoring",
        "Performance optimization",
        "CI/CD setup",
        "Direct Slack access",
      ],
      cta: "Let's Talk",
      highlight: true,
    },
    {
      label: "Scale",
      title: "Full Team Restructuring",
      price: "Custom",
      timeline: "2–4 dedicated devs",
      features: [
        "Everything in Growth",
        "Dedicated dev team",
        "Iterative migration",
        "Full-stack coverage",
        "Sprint planning",
        "Technical leadership",
        "Architecture documentation",
      ],
      cta: "Contact Us",
      highlight: false,
    },
  ];

  return (
    <section
      id="pricing"
      ref={sectionRef}
      className="py-24 md:py-36 px-6 md:px-12 max-w-7xl mx-auto"
    >
      <div className="pricing-heading">
        <div className="flex items-center gap-3 mb-4">
          <span className="w-8 h-[2px] bg-signal" />
          <span className="text-xs font-mono text-grey uppercase tracking-widest">
            Investment
          </span>
        </div>
        <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-4">
          Choose your{" "}
          <span className="font-serif italic text-signal">rescue plan.</span>
        </h2>
        <p className="text-grey text-base md:text-lg leading-relaxed max-w-2xl mb-12 md:mb-16">
          Whether you need a one-time audit or an ongoing engineering partner,
          we have a plan that fits your stage.
        </p>
      </div>

      <div className="tier-grid grid md:grid-cols-3 gap-4 md:gap-6">
        {tiers.map((t) => (
          <div
            key={t.label}
            className={`${t.highlight ? "tier-card-highlight" : "tier-card-side"} rounded-[1.5rem] md:rounded-[2rem] p-6 md:p-8 flex flex-col transition-all duration-500 hover:-translate-y-1 ${
              t.highlight
                ? "bg-black text-offwhite border border-offwhite/10 shadow-[0_12px_40px_rgba(0,0,0,0.25)]"
                : "bg-white border border-bordergrey shadow-[0_4px_24px_rgba(0,0,0,0.06)] hover:shadow-[0_12px_40px_rgba(0,0,0,0.10)]"
            }`}
          >
            <span
              className={`text-[10px] font-mono uppercase tracking-widest mb-2 ${t.highlight ? "text-signal" : "text-grey"}`}
            >
              {t.label}
            </span>
            <h3 className="text-xl font-bold tracking-tight mb-1">{t.title}</h3>
            <div className="mb-1">
              <span className="text-2xl md:text-3xl font-bold font-mono">
                {t.price}
              </span>
            </div>
            <span
              className={`text-xs font-mono mb-6 ${t.highlight ? "text-offwhite/40" : "text-grey/60"}`}
            >
              {t.timeline}
            </span>

            <ul className="flex-1 space-y-3 mb-8">
              {t.features.map((f) => (
                <li
                  key={f}
                  className={`tier-feature flex items-start gap-2 text-sm leading-relaxed ${t.highlight ? "text-offwhite/70" : "text-grey"}`}
                >
                  <span className="text-signal mt-0.5 flex-shrink-0">
                    &bull;
                  </span>
                  {f}
                </li>
              ))}
            </ul>

            <a
              href="#contact"
              className={`group btn-magnetic inline-flex items-center justify-center gap-2 font-semibold px-6 py-3.5 rounded-[2rem] text-sm cursor-pointer ${
                t.highlight
                  ? "bg-signal text-offwhite"
                  : "bg-black text-offwhite"
              }`}
            >
              <span
                className={`btn-bg rounded-[2rem] ${t.highlight ? "bg-offwhite" : "bg-signal"}`}
              />
              <span
                className={`relative z-10 flex items-center gap-2 transition-colors duration-300 ${t.highlight ? "group-hover:text-black" : ""}`}
              >
                {t.cta} <ArrowRight size={14} />
              </span>
            </a>
          </div>
        ))}
      </div>
    </section>
  );
}

/* ─────────────────────────────────────────────
   TEAM — with glowing rings + hover tilt
   ───────────────────────────────────────────── */
function Team() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Heading
      gsap.from(".team-heading", {
        y: 50,
        opacity: 0,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 70%",
        },
      });

      // Cards float up with stagger
      gsap.fromTo(
        ".team-card",
        { y: 80, opacity: 0, scale: 0.9 },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          duration: 1,
          stagger: 0.2,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".team-grid",
            start: "top 75%",
          },
        },
      );

      // Ring glow pulse (continuous)
      gsap.to(".team-ring", {
        boxShadow: "0 0 30px 6px rgba(230,59,46,0.15)",
        duration: 2,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });

      // Rotating border accent on avatars
      gsap.to(".team-ring-accent", {
        rotation: 360,
        duration: 12,
        repeat: -1,
        ease: "none",
      });

      // Names and roles slide in
      gsap.from(".team-name", {
        y: 20,
        opacity: 0,
        duration: 0.6,
        stagger: 0.2,
        delay: 0.5,
        ease: "power2.out",
        scrollTrigger: {
          trigger: ".team-grid",
          start: "top 75%",
        },
      });

      gsap.from(".team-role", {
        y: 15,
        opacity: 0,
        duration: 0.6,
        stagger: 0.2,
        delay: 0.7,
        ease: "power2.out",
        scrollTrigger: {
          trigger: ".team-grid",
          start: "top 75%",
        },
      });

      // Background grid parallax
      gsap.to(".team-grid-bg", {
        backgroundPosition: "-30px -30px",
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top bottom",
          end: "bottom top",
          scrub: 1,
        },
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  const members = [
    {
      name: "Frane Šitum",
      role: "Senior Backend Developer — CTO",
      img: franeImg,
    },
    {
      name: "Josip Gajšak",
      role: "Senior Project Manager — CEO",
      img: josipImg,
    },
    {
      name: "Luka Đurišić",
      role: "Senior Full Stack Developer — CTO",
      img: lukaImg,
    },
  ];

  return (
    <section
      id="team"
      ref={sectionRef}
      className="relative py-28 md:py-40 px-6 md:px-12 bg-black overflow-hidden"
    >
      <div
        className="team-grid-bg absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `
            linear-gradient(#F5F3EE 1px, transparent 1px),
            linear-gradient(90deg, #F5F3EE 1px, transparent 1px)
          `,
          backgroundSize: "60px 60px",
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto">
        <div className="team-heading">
          <div className="flex items-center gap-3 mb-4">
            <span className="w-8 h-[2px] bg-signal" />
            <span className="text-xs font-mono text-offwhite/50 uppercase tracking-widest">
              Our Team
            </span>
          </div>
          <h2 className="text-offwhite text-3xl md:text-5xl font-bold tracking-tight mb-4">
            Built by engineers who've{" "}
            <span className="font-serif italic text-signal">
              done this at scale.
            </span>
          </h2>
          <p className="text-offwhite/40 text-base md:text-lg leading-relaxed max-w-2xl mb-12 md:mb-16">
            We're not AI skeptics — we use these tools every day. But we also
            know where they break down, and that's exactly where we step in.
          </p>
        </div>

        <div className="team-grid grid md:grid-cols-3 gap-6 md:gap-8">
          {members.map((m, i) => (
            <div
              key={i}
              className="team-card flex flex-col items-center text-center group"
            >
              {/* Circular placeholder with glowing ring */}
              <div className="relative mb-6">
                {/* Rotating accent ring */}
                <div
                  className="team-ring-accent absolute -inset-1 rounded-full pointer-events-none"
                  style={{
                    background: `conic-gradient(from ${i * 120}deg, transparent 0%, #E63B2E 25%, transparent 50%)`,
                    opacity: 0.3,
                  }}
                />
                <div
                  className="team-ring relative w-32 h-32 md:w-40 md:h-40 rounded-full border-2 border-offwhite/10 overflow-hidden transition-transform duration-500 group-hover:scale-105"
                  style={{
                    background: "linear-gradient(135deg, #2A2A2A 0%, #1A1A1A 50%, #111111 100%)",
                  }}
                >
                  <img
                    src={m.img}
                    alt={m.name}
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
              <h3 className="team-name text-offwhite text-lg font-bold tracking-tight mb-1">
                {m.name}
              </h3>
              <span className="team-role text-signal text-sm font-mono tracking-wider">
                {m.role}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─────────────────────────────────────────────
   CTA / CONTACT — with gradient shift
   ───────────────────────────────────────────── */
function Contact() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".contact-reveal", {
        y: 60,
        opacity: 0,
        duration: 1,
        stagger: 0.12,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 70%",
        },
      });

      // CTA buttons scale-bounce
      gsap.from(".contact-btn", {
        scale: 0.8,
        opacity: 0,
        duration: 0.8,
        stagger: 0.15,
        delay: 0.5,
        ease: "back.out(2)",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 70%",
        },
      });

      // Floating gradient orb
      gsap.to(".contact-orb", {
        y: -30,
        x: 20,
        duration: 6,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="relative py-24 md:py-36 px-6 md:px-12 overflow-hidden"
    >
      {/* Floating orb */}
      <div
        className="contact-orb absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full pointer-events-none"
        style={{
          background:
            "radial-gradient(circle, rgba(230,59,46,0.06) 0%, transparent 70%)",
        }}
      />

      <div className="relative z-10 max-w-[700px] mx-auto text-center">
        <h2 className="contact-reveal text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight mb-6">
          Let's look at your{" "}
          <span className="font-serif italic text-signal">codebase.</span>
        </h2>

        <p className="contact-reveal text-grey text-base md:text-lg leading-relaxed mb-4">
          Tell us about your app and what's worrying you. We'll take a look and
          get back to you with a few concrete observations — no call needed, no
          commitment.
        </p>

        <p className="contact-reveal text-grey/60 text-sm leading-relaxed mb-10">
          Or if you prefer a conversation, book a free consultation and we'll
          walk through everything together.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <a
            href="mailto:meet.digitalforge@gmail.com"
            className="contact-btn group btn-magnetic inline-flex items-center gap-3 bg-signal text-offwhite font-semibold px-8 py-4 rounded-[2rem] text-lg cursor-pointer"
          >
            <span className="btn-bg bg-black rounded-[2rem]" />
            <span className="relative z-10 flex items-center gap-3 transition-colors duration-300">
              Get Our Take <ArrowRight size={18} />
            </span>
          </a>

          <a
            href="mailto:meet.digitalforge@gmail.com"
            className="contact-btn group btn-magnetic inline-flex items-center gap-3 bg-black text-offwhite font-semibold px-8 py-4 rounded-[2rem] text-lg cursor-pointer"
          >
            <span className="btn-bg bg-signal rounded-[2rem]" />
            <span className="relative z-10 flex items-center gap-3 transition-colors duration-300">
              Book a Call <ArrowRight size={18} />
            </span>
          </a>
        </div>

        <p className="contact-reveal text-grey/50 text-xs font-mono tracking-wider uppercase mt-6">
          Typical response time: under 24 hours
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
    <footer className="bg-charcoal text-offwhite">
      <div className="max-w-7xl mx-auto px-6 md:px-12 py-16">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div>
            <Link to="/" className="text-2xl font-bold tracking-tight">
              Digital<span className="text-signal">Forge</span>
            </Link>
            <p className="text-offwhite/40 text-sm mt-2">
              Rescuing vibe-coded apps since day one.
            </p>
          </div>

          <div className="flex items-center gap-6">
            <Link
              to="/"
              className="link-lift text-offwhite/60 hover:text-offwhite text-sm transition-colors"
            >
              Home
            </Link>
            <Link
              to="/privacy"
              className="link-lift text-offwhite/60 hover:text-offwhite text-sm transition-colors"
            >
              Privacy
            </Link>
            <Link
              to="/terms"
              className="link-lift text-offwhite/60 hover:text-offwhite text-sm transition-colors"
            >
              Terms
            </Link>
          </div>
        </div>

        <div className="border-t border-offwhite/10 mt-8 pt-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <span className="text-offwhite/50 text-xs font-mono">
            &copy; 2026 DigitalForge. All rights reserved.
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
   PAGE EXPORT
   ───────────────────────────────────────────── */
export default function Rebuild() {
  return (
    <>
      <Navbar />
      <Hero />
      <SectionWipe />
      <PainPoints />
      <Manifesto />
      <SectionWipe />
      <Process />
      <SectionWipe />
      <Pricing />
      <Team />
      <Contact />
      <Footer />
    </>
  );
}
