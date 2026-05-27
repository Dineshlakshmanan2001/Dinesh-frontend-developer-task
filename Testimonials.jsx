import { useRef, useEffect, useState } from "react";
import { HiStar } from "react-icons/hi";
import { SiGoogleplay, SiAppstore } from "react-icons/si";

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

function AnimatedCounter({ target, suffix = "", duration = 2000 }) {
  const [count, setCount] = useState(0);
  const [started, setStarted] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting && !started) setStarted(true); },
      { threshold: 0.5 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [started]);

  useEffect(() => {
    if (!started) return;
    let start = 0;
    const step = target / (duration / 16);
    const timer = setInterval(() => {
      start += step;
      if (start >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, 16);
    return () => clearInterval(timer);
  }, [started, target, duration]);

  return (
    <span ref={ref} className="font-bebas text-5xl md:text-6xl gradient-text">
      {count.toLocaleString()}{suffix}
    </span>
  );
}

const testimonials = [
  {
    name: "Rahul Sharma",
    handle: "@rahulsharma",
    text: "CRED changed how I think about credit card bills. I actually look forward to paying them now! The rewards are insane.",
    rating: 5,
  },
  {
    name: "Priya Nair",
    handle: "@priyanair",
    text: "The UX is so smooth and premium. Nothing else comes close. I've referred all my friends and family.",
    rating: 5,
  },
  {
    name: "Arjun Mehta",
    handle: "@arjunmehta",
    text: "Credit score tracking is free and accurate. Got personalised tips that actually improved my score by 40 points.",
    rating: 5,
  },
  {
    name: "Sneha Patel",
    handle: "@snehapatel",
    text: "The cashback and CRED coins are real money. I've redeemed worth ₹12,000 in the last year alone.",
    rating: 5,
  },
];

export default function Testimonials() {
  const ref = useRef(null);
  useScrollReveal(ref);

  return (
    <section id="testimonials" className="py-28 bg-[#0c0c0c] relative overflow-hidden">
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-96 h-40 bg-cred-gold/5 blur-[80px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6">
        <div ref={ref} className="fade-in-section text-center mb-16">
          <p className="font-dm text-cred-gold text-sm uppercase tracking-widest mb-4">What Members Say</p>
          <h2 className="font-bebas text-[clamp(3rem,8vw,7rem)] leading-none">
            <span className="text-cred-white">LOVED BY</span>
            <br />
            <span className="gradient-text">MILLIONS</span>
          </h2>
        </div>

        {/* Store ratings */}
        <div className="grid md:grid-cols-2 gap-5 mb-12">
          <div className="glass-card p-7 flex items-center gap-5">
            <SiAppstore className="text-5xl text-cred-white" />
            <div>
              <div className="flex items-center gap-1 mb-1">
                {[...Array(5)].map((_, i) => <HiStar key={i} className="text-cred-gold text-lg" />)}
              </div>
              <div className="font-bebas text-3xl text-cred-white">4.8 / 5</div>
              <div className="font-dm text-xs text-cred-gray tracking-widest uppercase mt-1">App Store · 2M+ Reviews</div>
            </div>
          </div>
          <div className="glass-card p-7 flex items-center gap-5">
            <SiGoogleplay className="text-5xl text-cred-white" />
            <div>
              <div className="flex items-center gap-1 mb-1">
                {[...Array(5)].map((_, i) => <HiStar key={i} className="text-cred-gold text-lg" />)}
              </div>
              <div className="font-bebas text-3xl text-cred-white">4.7 / 5</div>
              <div className="font-dm text-xs text-cred-gray tracking-widest uppercase mt-1">Play Store · 5M+ Reviews</div>
            </div>
          </div>
        </div>

        {/* Stats counters */}
        <div className="glass-card p-8 mb-12">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {[
              { target: 10, suffix: "M+", label: "Members" },
              { target: 75, suffix: "Cr+", label: "Bills Paid" },
              { target: 3000, suffix: "+", label: "Brand Partners" },
              { target: 98, suffix: "%", label: "Happy Users" },
            ].map((stat) => (
              <div key={stat.label}>
                <AnimatedCounter target={stat.target} suffix={stat.suffix} />
                <div className="font-dm text-xs text-cred-gray uppercase tracking-widest mt-2">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Testimonial cards */}
        <div className="grid md:grid-cols-2 gap-5">
          {testimonials.map((t, i) => (
            <div
              key={t.name}
              className="glass-card p-7 hover:border-cred-gold/20 transition-all duration-300 hover:-translate-y-1"
              style={{ animationDelay: `${i * 0.1}s` }}
            >
              <div className="flex items-center gap-1 mb-4">
                {[...Array(t.rating)].map((_, i) => <HiStar key={i} className="text-cred-gold text-sm" />)}
              </div>
              <p className="font-dm text-cred-white text-base leading-relaxed mb-5">"{t.text}"</p>
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-full bg-cred-gold/20 flex items-center justify-center">
                  <span className="font-syne font-bold text-cred-gold text-sm">{t.name[0]}</span>
                </div>
                <div>
                  <div className="font-syne font-semibold text-cred-white text-sm">{t.name}</div>
                  <div className="font-dm text-cred-gray text-xs">{t.handle}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
