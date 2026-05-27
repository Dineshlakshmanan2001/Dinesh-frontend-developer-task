import { useRef, useEffect, useState } from "react";

function useScrollReveal(ref) {
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) entry.target.classList.add("visible"); },
      { threshold: 0.1 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [ref]);
}

function TiltCard({ children, className }) {
  const cardRef = useRef(null);

  const handleMouseMove = (e) => {
    const card = cardRef.current;
    if (!card) return;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    const rotateX = ((y - centerY) / centerY) * -8;
    const rotateY = ((x - centerX) / centerX) * 8;
    card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.02)`;
  };

  const handleMouseLeave = () => {
    if (cardRef.current) {
      cardRef.current.style.transform = "perspective(1000px) rotateX(0) rotateY(0) scale(1)";
    }
  };

  return (
    <div
      ref={cardRef}
      className={className}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ transition: "transform 0.3s ease" }}
    >
      {children}
    </div>
  );
}

export default function NeoPOP() {
  const ref = useRef(null);
  useScrollReveal(ref);

  return (
    <section id="neopop" className="py-28 bg-cred-black relative overflow-hidden">
      <div className="absolute top-1/2 right-0 w-80 h-80 rounded-full bg-cred-gold/5 blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6">
        <div ref={ref} className="fade-in-section text-center mb-16">
          <p className="font-dm text-cred-gold text-sm uppercase tracking-widest mb-4">Design System</p>
          <h2 className="font-bebas text-[clamp(3rem,8vw,7rem)] leading-none">
            <span className="text-cred-white">BUILT WITH</span>
            <br />
            <span className="gradient-text">NEOPOP UI</span>
          </h2>
          <p className="font-dm text-cred-gray text-lg max-w-xl mx-auto mt-4">
            CRED's proprietary design system. Bold, premium, and built for delight.
          </p>
        </div>

        {/* Cards grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {/* Glassmorphism card */}
          <TiltCard className="glass-card p-8 cursor-pointer">
            <div className="w-12 h-12 mb-4 rounded-xl bg-gradient-to-br from-cred-gold/30 to-cred-gold/5 flex items-center justify-center border border-cred-gold/20">
              <span className="text-cred-gold font-bebas text-xl">G</span>
            </div>
            <h3 className="font-syne text-lg font-bold text-cred-white mb-2">Glassmorphism</h3>
            <p className="font-dm text-cred-gray text-sm leading-relaxed">
              Frosted glass surfaces with layered transparencies for depth and elegance.
            </p>
            <div className="mt-5 h-px bg-gradient-to-r from-cred-gold/50 to-transparent" />
          </TiltCard>

          {/* 3D Button card */}
          <TiltCard className="glass-card p-8 cursor-pointer border-cred-gold/20">
            <div className="w-12 h-12 mb-4 rounded-xl bg-cred-gold flex items-center justify-center" style={{ boxShadow: "4px 4px 0px #8a6a2e" }}>
              <span className="text-black font-bebas text-xl">3D</span>
            </div>
            <h3 className="font-syne text-lg font-bold text-cred-white mb-2">3D Buttons</h3>
            <p className="font-dm text-cred-gray text-sm leading-relaxed">
              NeoPOP 3D offset shadows give buttons a tactile, physical feel that demands interaction.
            </p>
            <div className="mt-5 flex gap-3">
              <button className="neopop-btn text-xs py-2 px-4">Click Me</button>
              <button className="neopop-btn-outline text-xs py-2 px-4">Outline</button>
            </div>
          </TiltCard>

          {/* Bold shadows card */}
          <TiltCard className="glass-card p-8 cursor-pointer">
            <div
              className="w-12 h-12 mb-4 bg-cred-white"
              style={{ boxShadow: "6px 6px 0px #c8a96e" }}
            />
            <h3 className="font-syne text-lg font-bold text-cred-white mb-2">Bold Shadows</h3>
            <p className="font-dm text-cred-gray text-sm leading-relaxed">
              Hard offset shadows replace soft blurs. Creates visual hierarchy that commands attention.
            </p>
            <div className="mt-5 h-px bg-gradient-to-r from-cred-gold/50 to-transparent" />
          </TiltCard>

          {/* Hover effects */}
          <TiltCard className="glass-card p-8 cursor-pointer md:col-span-2">
            <h3 className="font-syne text-lg font-bold text-cred-white mb-4">Smooth Hover Effects</h3>
            <div className="flex flex-wrap gap-3">
              {["Premium", "Exclusive", "Rewards", "Members", "Gold"].map((tag) => (
                <span
                  key={tag}
                  className="font-dm text-sm px-4 py-2 border border-cred-gold/30 text-cred-gold rounded-sm cursor-pointer
                             hover:bg-cred-gold hover:text-black transition-all duration-300 hover:shadow-[3px_3px_0px_#8a6a2e]"
                >
                  {tag}
                </span>
              ))}
            </div>
          </TiltCard>

          {/* Premium layouts */}
          <TiltCard className="glass-card p-8 cursor-pointer overflow-hidden relative">
            <div className="absolute top-0 right-0 w-24 h-24 bg-cred-gold/10 rounded-bl-full" />
            <h3 className="font-syne text-lg font-bold text-cred-white mb-2">Premium Layouts</h3>
            <p className="font-dm text-cred-gray text-sm leading-relaxed">
              Asymmetric grids, generous whitespace, and editorial-style type hierarchies.
            </p>
            <div className="mt-4 flex items-end gap-2">
              {[40, 60, 35, 80, 55, 70].map((h, i) => (
                <div
                  key={i}
                  className="flex-1 bg-cred-gold/40 rounded-sm transition-all duration-300 hover:bg-cred-gold"
                  style={{ height: `${h}px` }}
                />
              ))}
            </div>
          </TiltCard>
        </div>
      </div>
    </section>
  );
}
