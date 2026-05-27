import { useEffect, useRef } from "react";
import { HiArrowRight } from "react-icons/hi";

export default function Hero() {
  const heroRef = useRef(null);

  useEffect(() => {
    const handleMouseMove = (e) => {
      const hero = heroRef.current;
      if (!hero) return;
      const { clientX, clientY } = e;
      const { width, height } = hero.getBoundingClientRect();
      const x = (clientX / width - 0.5) * 20;
      const y = (clientY / height - 0.5) * 20;
      hero.style.setProperty("--mx", `${x}px`);
      hero.style.setProperty("--my", `${y}px`);
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return (
    <section
      id="home"
      ref={heroRef}
      className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden bg-cred-black"
    >
      {/* Gradient orbs */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full bg-cred-gold/5 blur-[120px] animate-pulse-gold pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-80 h-80 rounded-full bg-cred-gold/8 blur-[100px] animate-pulse-gold pointer-events-none" style={{ animationDelay: "1.5s" }} />

      {/* Grid lines */}
      <div
        className="absolute inset-0 opacity-[0.03] pointer-events-none"
        style={{
          backgroundImage:
            "linear-gradient(#c8a96e 1px, transparent 1px), linear-gradient(90deg, #c8a96e 1px, transparent 1px)",
          backgroundSize: "80px 80px",
        }}
      />

      {/* Floating orbs */}
      <div className="absolute top-32 left-16 w-3 h-3 rounded-full bg-cred-gold animate-float-slow opacity-60" />
      <div className="absolute top-48 right-20 w-2 h-2 rounded-full bg-cred-gold animate-float-fast opacity-40" style={{ animationDelay: "1s" }} />
      <div className="absolute bottom-40 left-24 w-4 h-4 rounded-full border border-cred-gold/40 animate-float-slow" style={{ animationDelay: "2s" }} />
      <div className="absolute bottom-32 right-32 w-2 h-2 rounded-full bg-cred-gold/60 animate-float-fast" style={{ animationDelay: "0.5s" }} />

      {/* Content */}
      <div className="relative z-10 text-center px-6 max-w-6xl mx-auto">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 border border-cred-gold/30 bg-cred-gold/5 px-4 py-2 mb-8 rounded-full">
          <div className="w-2 h-2 rounded-full bg-cred-gold animate-pulse" />
          <span className="font-dm text-sm text-cred-gold tracking-widest uppercase">
            Members Only Club
          </span>
        </div>

        {/* Headline */}
        <h1 className="font-bebas text-[clamp(4rem,15vw,14rem)] leading-none tracking-tight mb-4">
          <span className="block text-cred-white">PAY YOUR</span>
          <span className="block gradient-text text-shadow-gold" style={{
            filter: "drop-shadow(0 0 60px rgba(200,169,110,0.3))"
          }}>CREDIT CARD</span>
          <span className="block text-cred-white">BILLS. GET</span>
          <span className="block gradient-text">REWARDED.</span>
        </h1>

        <p className="font-dm text-cred-gray text-lg md:text-xl max-w-2xl mx-auto mt-6 mb-10 leading-relaxed">
          CRED is an exclusive members-only club that rewards you for paying your
          credit card bills on time. Join 10M+ premium members.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <button className="neopop-btn text-base flex items-center gap-2 group">
            Get Started Free
            <HiArrowRight className="group-hover:translate-x-1 transition-transform" />
          </button>
          <button className="neopop-btn-outline text-base">
            Watch How It Works
          </button>
        </div>

        {/* Stats row */}
        <div className="flex flex-wrap items-center justify-center gap-8 md:gap-16 mt-16">
          {[
            { value: "10M+", label: "Members" },
            { value: "₹2000Cr+", label: "Bills Paid" },
            { value: "4.8★", label: "App Rating" },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="font-bebas text-4xl md:text-5xl gradient-text">{stat.value}</div>
              <div className="font-dm text-xs text-cred-gray uppercase tracking-widest mt-1">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2">
        <span className="font-dm text-xs text-cred-gray tracking-widest uppercase">Scroll</span>
        <div className="w-px h-12 bg-gradient-to-b from-cred-gold to-transparent" />
      </div>
    </section>
  );
}
