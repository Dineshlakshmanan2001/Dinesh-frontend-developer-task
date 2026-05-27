export default function Loader({ hide }) {
  return (
    <div className={`loader ${hide ? "hide" : ""}`}>
      <div className="text-center">
        <div className="flex items-center gap-3 mb-4 justify-center">
          <div
            className="w-12 h-12 bg-cred-gold flex items-center justify-center animate-pulse"
            style={{ boxShadow: "6px 6px 0px #8a6a2e" }}
          >
            <span className="font-bebas text-black text-2xl">C</span>
          </div>
        </div>
        <div className="font-bebas text-3xl tracking-widest gradient-text mb-3">CRED</div>
        <div className="flex gap-1 justify-center">
          {[0, 1, 2].map((i) => (
            <div
              key={i}
              className="w-1.5 h-1.5 rounded-full bg-cred-gold animate-bounce"
              style={{ animationDelay: `${i * 0.2}s` }}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
