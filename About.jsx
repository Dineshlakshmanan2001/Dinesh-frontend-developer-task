import { useEffect, useRef } from "react";
import { HiShieldCheck, HiStar, HiLockClosed } from "react-icons/hi";

function useScrollReveal(ref) {
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
        }
      },
      { threshold: 0.15 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [ref]);
}

export default function About() {
  const ref1 = useRef(null);
  const ref2 = useRef(null);
  const ref3 = useRef(null);
  useScrollReveal(ref1);
  useScrollReveal(ref2);
  useScrollReveal(ref3);

  const pillars = [
    {
      icon: <HiShieldCheck className="text-3xl text-cred-gold" />,
      title: "Trust",
      desc: "Bank-grade security with 256-bit encryption. Your data never leaves our secured vaults.",
    },
    {
      icon: <HiStar className="text-3xl text-cred-gold" />,
      title: "Exclusivity",
      desc: "Not everyone can join. CRED is for creditworthy individuals who value premium experiences.",
    },
    {
      icon: <HiLockClosed className="text-3xl text-cred-gold" />,
      title: "Rewards",
      desc: "Every bill paid earns CRED coins. Redeem across 3000+ premium brands and experiences.",
    },
  ];

  return (
    <section id="about" className="py-28 bg-cred-black relative overflow-hidden">
      {/* Side decoration */}
      <div className="absolute left-0 top-0 w-1 h-full bg-gradient-to-b from-transparent via-cred-gold/30 to-transparent" />

      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left — Text */}
          <div ref={ref1} className="fade-in-section">
            <p className="font-dm text-cred-gold text-sm uppercase tracking-widest mb-4">
              About CRED
            </p>
            <h2 className="font-bebas text-[clamp(3rem,8vw,7rem)] leading-none mb-6">
              <span className="text-cred-white">A CLUB FOR THE</span>
              <br />
              <span className="gradient-text">CREDITWORTHY</span>
            </h2>
            <p className="font-dm text-cred-gray text-lg leading-relaxed mb-8">
              CRED was built on a simple belief — good behaviour should be
              rewarded. If you pay your credit card bills on time, you deserve to
              be celebrated. So we built a members-only club just for people like
              you.
            </p>
            <p className="font-dm text-cred-gray text-base leading-relaxed mb-10">
              Every payment earns you CRED coins. Every coin unlocks something
              extraordinary — from cashbacks to travel upgrades to exclusive brand
              partnerships.
            </p>
            <button className="neopop-btn text-sm">
              Join the Club
            </button>
          </div>

          {/* Right — Pillars */}
          <div ref={ref2} className="fade-in-section space-y-4" style={{ transitionDelay: "0.2s" }}>
            {pillars.map((p) => (
              <div
                key={p.title}
                className="glass-card p-6 flex items-start gap-5 group hover:border-cred-gold/30 transition-all duration-300 hover:bg-cred-gold/5"
              >
                <div className="w-12 h-12 bg-cred-gold/10 flex items-center justify-center rounded-xl flex-shrink-0 group-hover:bg-cred-gold/20 transition-colors">
                  {p.icon}
                </div>
                <div>
                  <h3 className="font-syne text-xl font-bold text-cred-white mb-2">{p.title}</h3>
                  <p className="font-dm text-cred-gray text-sm leading-relaxed">{p.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom marquee */}
        <div ref={ref3} className="fade-in-section mt-20 overflow-hidden border-t border-b border-white/5 py-5" style={{ transitionDelay: "0.4s" }}>
          <div className="flex gap-12 animate-[marquee_20s_linear_infinite] whitespace-nowrap"
            style={{ animation: "marquee 20s linear infinite" }}>
            {[...Array(3)].map((_, i) =>
              ["CREDIT CARDS", "REWARDS", "CRED COINS", "CASHBACK", "UPI", "CREDIT SCORE", "MEMBERS ONLY"].map((text) => (
                <span key={`${text}-${i}`} className="font-bebas text-xl text-cred-gray/40 tracking-widest">
                  {text} &nbsp;·&nbsp;
                </span>
              ))
            )}
          </div>
        </div>
      </div>

      <style>{`
        @keyframes marquee {
          from { transform: translateX(0); }
          to { transform: translateX(-33.33%); }
        }
      `}</style>
    </section>
  );
}
