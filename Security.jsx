import { useRef, useEffect } from "react";
import { HiLockClosed, HiShieldCheck, HiEye, HiFingerPrint, HiServer, HiKey } from "react-icons/hi";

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

const securityFeatures = [
  { icon: <HiLockClosed />, title: "256-bit Encryption", desc: "Military-grade encryption protects every transaction and data point." },
  { icon: <HiShieldCheck />, title: "Secure Payments", desc: "PCI-DSS Level 1 certified. The highest standard in payment security." },
  { icon: <HiEye />, title: "Privacy First", desc: "We never sell your data. Ever. Your financial data is yours alone." },
  { icon: <HiFingerPrint />, title: "Biometric Auth", desc: "Fingerprint and face ID authentication for every login." },
  { icon: <HiServer />, title: "Data Protection", desc: "ISO 27001 certified infrastructure with zero-knowledge architecture." },
  { icon: <HiKey />, title: "2FA Security", desc: "Two-factor authentication on every device and every session." },
];

export default function Security() {
  const ref = useRef(null);
  useScrollReveal(ref);

  return (
    <section id="security" className="py-28 bg-cred-black relative overflow-hidden">
      {/* Decorative circles */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full border border-cred-gold/5 pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] rounded-full border border-cred-gold/8 pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[200px] h-[200px] rounded-full border border-cred-gold/15 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div ref={ref} className="fade-in-section text-center mb-16">
          <p className="font-dm text-cred-gold text-sm uppercase tracking-widest mb-4">Your Safety</p>
          <h2 className="font-bebas text-[clamp(3rem,8vw,7rem)] leading-none">
            <span className="text-cred-white">SECURITY IS</span>
            <br />
            <span className="gradient-text">OUR PROMISE</span>
          </h2>
          <p className="font-dm text-cred-gray text-lg max-w-2xl mx-auto mt-4">
            Your financial data is protected by the same level of security used by
            top banks and financial institutions worldwide.
          </p>
        </div>

        {/* Security grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5 mb-16">
          {securityFeatures.map((f, i) => (
            <SecurityCard key={f.title} feature={f} delay={i * 0.08} />
          ))}
        </div>

        {/* Trust bar */}
        <div className="glass-card p-8 border-cred-gold/20">
          <div className="flex flex-wrap items-center justify-center gap-10 md:gap-16">
            {[
              { label: "PCI DSS", sub: "Level 1 Certified" },
              { label: "ISO 27001", sub: "Certified" },
              { label: "256-bit", sub: "SSL Encryption" },
              { label: "RBI", sub: "Regulated" },
            ].map((cert) => (
              <div key={cert.label} className="text-center">
                <div className="font-bebas text-2xl gradient-text">{cert.label}</div>
                <div className="font-dm text-xs text-cred-gray uppercase tracking-widest">{cert.sub}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function SecurityCard({ feature, delay }) {
  const ref = useRef(null);
  useScrollReveal(ref);

  return (
    <div
      ref={ref}
      className="fade-in-section glass-card p-7 group hover:border-cred-gold/25 transition-all duration-400 hover:-translate-y-1 cursor-default"
      style={{ transitionDelay: `${delay}s` }}
    >
      <div className="w-12 h-12 bg-cred-gold/10 rounded-xl flex items-center justify-center text-cred-gold text-2xl mb-5 group-hover:bg-cred-gold/20 transition-colors border border-cred-gold/20 animate-glow">
        {feature.icon}
      </div>
      <h3 className="font-syne text-base font-bold text-cred-white mb-2">{feature.title}</h3>
      <p className="font-dm text-cred-gray text-sm leading-relaxed">{feature.desc}</p>
    </div>
  );
}
