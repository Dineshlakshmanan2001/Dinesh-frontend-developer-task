import { useRef } from "react";
import {
  HiCreditCard, HiGift, HiChartBar, HiCurrencyRupee,
  HiSparkles, HiCash
} from "react-icons/hi";
import { useEffect } from "react";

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

const features = [
  {
    icon: <HiCreditCard className="text-4xl" />,
    title: "Credit Card Bills",
    desc: "Pay all your credit card bills from one place. Never miss a due date again.",
    tag: "Most Used",
    color: "#c8a96e",
  },
  {
    icon: <HiGift className="text-4xl" />,
    title: "Rewards",
    desc: "Earn CRED coins on every payment. Unlock exclusive deals from 3000+ brands.",
    tag: "Fan Favourite",
    color: "#e8c98e",
  },
  {
    icon: <HiChartBar className="text-4xl" />,
    title: "Credit Score",
    desc: "Track your credit score for free. Get personalised tips to improve it over time.",
    tag: "Free Feature",
    color: "#a8896e",
  },
  {
    icon: <HiCurrencyRupee className="text-4xl" />,
    title: "UPI Payments",
    desc: "Send money, pay bills, and split expenses instantly using CRED UPI.",
    tag: "New",
    color: "#c8a96e",
  },
  {
    icon: <HiSparkles className="text-4xl" />,
    title: "CRED Coins",
    desc: "Your loyalty currency. Earn, stack and spend on premium experiences.",
    tag: "Exclusive",
    color: "#e8c98e",
  },
  {
    icon: <HiCash className="text-4xl" />,
    title: "Cashback",
    desc: "Real money back on your spends. No strings attached. Just pure savings.",
    tag: "Popular",
    color: "#a8896e",
  },
];

export default function Features() {
  const ref = useRef(null);
  useScrollReveal(ref);

  return (
    <section id="features" className="py-28 bg-[#0c0c0c] relative overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-px h-24 bg-gradient-to-b from-cred-gold/50 to-transparent" />

      <div className="max-w-7xl mx-auto px-6">
        <div ref={ref} className="fade-in-section text-center mb-16">
          <p className="font-dm text-cred-gold text-sm uppercase tracking-widest mb-4">What We Offer</p>
          <h2 className="font-bebas text-[clamp(3rem,8vw,7rem)] leading-none">
            <span className="text-cred-white">EVERYTHING YOU</span>
            <br />
            <span className="gradient-text">NEED & MORE</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {features.map((f, i) => (
            <FeatureCard key={f.title} feature={f} delay={i * 0.1} />
          ))}
        </div>
      </div>
    </section>
  );
}

function FeatureCard({ feature, delay }) {
  const ref = useRef(null);
  useScrollReveal(ref);

  return (
    <div
      ref={ref}
      className="fade-in-section glass-card p-7 group relative overflow-hidden hover:border-cred-gold/30 transition-all duration-500 hover:-translate-y-1 cursor-pointer"
      style={{ transitionDelay: `${delay}s` }}
    >
      {/* Hover glow */}
      <div className="absolute inset-0 bg-gradient-to-br from-cred-gold/0 to-cred-gold/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl" />

      {/* Tag */}
      <span
        className="inline-block font-dm text-xs px-3 py-1 rounded-full mb-5 tracking-wide"
        style={{
          background: `${feature.color}15`,
          color: feature.color,
          border: `1px solid ${feature.color}30`,
        }}
      >
        {feature.tag}
      </span>

      {/* Icon */}
      <div className="mb-4" style={{ color: feature.color }}>
        {feature.icon}
      </div>

      <h3 className="font-syne text-xl font-bold text-cred-white mb-3">{feature.title}</h3>
      <p className="font-dm text-cred-gray text-sm leading-relaxed">{feature.desc}</p>

      {/* Arrow */}
      <div className="mt-5 flex items-center gap-2 text-cred-gold/0 group-hover:text-cred-gold transition-colors duration-300">
        <span className="font-syne text-sm font-semibold">Learn More</span>
        <span className="translate-x-0 group-hover:translate-x-1 transition-transform">→</span>
      </div>
    </div>
  );
}
