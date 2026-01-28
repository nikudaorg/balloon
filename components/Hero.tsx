type Stat = {
  value: string;
  label: string;
};

const stats: Stat[] = [
  { value: "24+ km", label: "Max Altitude" },
  { value: "3.5 hrs", label: "Build Time" },
  { value: "16+ hrs", label: "Flight Duration" },
  { value: "0 L", label: "Helium Needed" },
];

const Hero = () => {
  return (
    <section className="min-h-screen flex flex-col justify-center items-center text-center px-4 py-8 relative">
      {/* Sun rays */}
      <div
        className="absolute top-[10%] right-[15%] w-36 h-36 rounded-full opacity-60"
        style={{
          background: "radial-gradient(circle, var(--sun-glow) 0%, var(--sun-yellow) 30%, transparent 70%)",
          animation: "pulse-glow 4s ease-in-out infinite",
        }}
      />

      {/* Balloon */}
      <div
        className="w-48 h-48 relative mb-12"
        style={{
          background: "radial-gradient(ellipse at 30% 20%, #3a3a3a 0%, var(--charcoal) 50%, #0a0a0a 100%)",
          borderRadius: "50% 50% 45% 45%",
          animation: "float 6s ease-in-out infinite",
          boxShadow: "inset -30px -30px 60px rgba(0,0,0,0.8), inset 20px 20px 40px rgba(100,100,100,0.1), 0 0 100px rgba(255,107,53,0.2)",
        }}
      >
        {/* Vent hole */}
        <div
          className="absolute -bottom-5 left-1/2 -translate-x-1/2 w-10 h-8"
          style={{
            borderLeft: "2px solid rgba(255,255,255,0.3)",
            borderRight: "2px solid rgba(255,255,255,0.3)",
            borderRadius: "0 0 50% 50%",
          }}
        />
        {/* Payload */}
        <div
          className="absolute -bottom-16 left-1/2 -translate-x-1/2 w-5 h-4 rounded-sm"
          style={{
            background: "var(--card-bg)",
            border: "1px solid var(--card-border)",
          }}
        />
      </div>

      <h1 className="text-gradient text-5xl md:text-7xl lg:text-8xl font-bold mb-4">
        The Balloon
      </h1>

      <p className="text-[var(--text-muted)] text-lg md:text-xl lg:text-2xl max-w-2xl mb-8">
        A solar-powered hot-air balloon that reaches the stratosphere. No helium. No rocket science. Just plastic, tape, and sunlight.
      </p>

      <div className="price-gradient text-[var(--sky-dark)] px-8 py-4 rounded-full text-2xl font-bold mb-8 shadow-[0_10px_40px_rgba(255,107,53,0.3)]">
        $30 to Build
      </div>

      <div className="flex flex-wrap justify-center gap-8 md:gap-12 mt-4">
        {stats.map((stat) => (
          <div key={stat.label} className="text-center">
            <div className="text-3xl md:text-4xl font-bold text-[var(--sun-yellow)]">
              {stat.value}
            </div>
            <div className="text-xs md:text-sm text-[var(--text-muted)] uppercase tracking-wider">
              {stat.label}
            </div>
          </div>
        ))}
      </div>

      {/* Scroll hint */}
      <div
        className="absolute bottom-8 left-1/2"
        style={{ animation: "bounce-down 2s infinite" }}
      >
        <svg
          className="w-6 h-6 stroke-[var(--text-muted)]"
          viewBox="0 0 24 24"
          fill="none"
          strokeWidth="2"
        >
          <path d="M7 13l5 5 5-5M7 6l5 5 5-5" />
        </svg>
      </div>
    </section>
  );
};

export default Hero;
