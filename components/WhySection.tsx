import Image from "next/image";

type WhyCard = {
  icon: string;
  title: string;
  description: string;
};

const whyCards: WhyCard[] = [
  {
    icon: "$",
    title: "Radically Affordable",
    description: "At ~$30 for materials, you can build a balloon that does what professional equipment costing thousands cannot easily do: sustained stratospheric flight.",
  },
  {
    icon: "He",
    title: "Zero Helium",
    description: "With helium prices rising 10% annually, the heliotrope uses only ambient air heated by the sun. It's sustainable and infinitely renewable.",
  },
  {
    icon: "km",
    title: "Edge of Space",
    description: "Float altitudes exceed 24 km (79,000 ft) - well into the stratosphere where the sky turns black and you can see Earth's curvature.",
  },
  {
    icon: "hr",
    title: "All-Day Flights",
    description: "Unlike weather balloons that burst after minutes, heliotropes float for 10-16 hours, landing gently at sunset. In Arctic summer, flights lasted 72+ hours.",
  },
  {
    icon: "kg",
    title: "Payload Capable",
    description: "Carry hundreds of grams to several kilograms of sensors, cameras, or experiments. The 6m balloon lifts 700g to 23 km altitude.",
  },
  {
    icon: "DIY",
    title: "Truly DIY",
    description: "Two people can build one in 3.5 hours using painter's plastic and packing tape. No welding, no specialized tools, no expertise needed.",
  },
];

// SVG Icons for altitude visualization
const BalloonIcon = () => (
  <svg viewBox="0 0 40 60" className="w-10 h-14 md:w-12 md:h-16">
    <ellipse cx="20" cy="22" rx="16" ry="20" fill="#1a1a1a" stroke="var(--sun-orange)" strokeWidth="1.5"/>
    <path d="M12 42 L20 55 L28 42" fill="none" stroke="var(--sun-orange)" strokeWidth="1"/>
    <rect x="17" y="55" width="6" height="4" fill="var(--sun-yellow)" rx="1"/>
  </svg>
);

const PlaneIcon = () => (
  <svg viewBox="0 0 50 30" className="w-12 h-7 md:w-14 md:h-8">
    <path d="M5 15 L20 15 L25 8 L30 15 L45 15 L42 18 L30 18 L25 25 L20 18 L8 18 Z" fill="#64748b" stroke="#94a3b8" strokeWidth="1"/>
    <circle cx="12" cy="20" r="2" fill="#475569"/>
    <circle cx="38" cy="20" r="2" fill="#475569"/>
  </svg>
);

const MountainIcon = () => (
  <svg viewBox="0 0 60 40" className="w-14 h-10 md:w-16 md:h-11">
    <path d="M0 40 L20 10 L30 25 L40 5 L60 40 Z" fill="#374151" stroke="#6b7280" strokeWidth="1"/>
    <path d="M35 5 L40 5 L50 25 L40 15 Z" fill="white" opacity="0.9"/>
    <path d="M15 10 L20 10 L25 20 L18 15 Z" fill="white" opacity="0.8"/>
  </svg>
);

const CloudIcon = () => (
  <svg viewBox="0 0 50 30" className="w-12 h-7 md:w-14 md:h-8">
    <ellipse cx="20" cy="18" rx="12" ry="8" fill="#94a3b8"/>
    <ellipse cx="32" cy="16" rx="10" ry="7" fill="#cbd5e1"/>
    <ellipse cx="26" cy="12" rx="8" ry="6" fill="#e2e8f0"/>
  </svg>
);

const OzoneIcon = () => (
  <svg viewBox="0 0 50 30" className="w-12 h-7 md:w-14 md:h-8">
    <ellipse cx="25" cy="15" rx="22" ry="10" fill="none" stroke="#8b5cf6" strokeWidth="2" strokeDasharray="4 2"/>
    <text x="25" y="18" textAnchor="middle" fill="#8b5cf6" fontSize="8" fontWeight="bold">O₃</text>
  </svg>
);

const GroundIcon = () => (
  <svg viewBox="0 0 60 25" className="w-14 h-6 md:w-16 md:h-7">
    <rect x="0" y="10" width="60" height="15" fill="#166534"/>
    <rect x="5" y="5" width="8" height="12" fill="#78350f"/>
    <polygon points="9,5 2,5 9,-2 16,5" fill="#15803d"/>
    <rect x="20" y="8" width="6" height="9" fill="#a3a3a3"/>
    <rect x="22" y="10" width="2" height="3" fill="#60a5fa"/>
    <rect x="35" y="3" width="10" height="14" fill="#a3a3a3"/>
    <rect x="37" y="5" width="2" height="3" fill="#fbbf24"/>
    <rect x="41" y="5" width="2" height="3" fill="#60a5fa"/>
    <rect x="37" y="10" width="2" height="3" fill="#60a5fa"/>
    <rect x="41" y="10" width="2" height="3" fill="#fbbf24"/>
  </svg>
);

type AltitudeItem = {
  km: number;
  label: string;
  icon: React.ReactNode;
  highlight?: boolean;
};

const altitudeItems: AltitudeItem[] = [
  { km: 30, label: "Ozone Layer", icon: <OzoneIcon /> },
  { km: 24, label: "The Balloon", icon: <BalloonIcon />, highlight: true },
  { km: 12, label: "Commercial Jets", icon: <PlaneIcon /> },
  { km: 9, label: "Mt. Everest", icon: <MountainIcon /> },
  { km: 3, label: "Clouds", icon: <CloudIcon /> },
  { km: 0, label: "Ground", icon: <GroundIcon /> },
];

const WhySection = () => {
  return (
    <section id="why" className="px-4 py-24 max-w-6xl mx-auto">
      <div className="text-center mb-16">
        <span className="inline-block bg-[var(--sun-orange)]/15 text-[var(--sun-orange)] px-4 py-2 rounded-full text-sm font-medium uppercase tracking-wider mb-4">
          Why It&apos;s Remarkable
        </span>
        <h2 className="text-4xl md:text-5xl font-bold mb-4">
          Stratospheric Science, Democratized
        </h2>
        <p className="text-[var(--text-muted)] max-w-xl mx-auto">
          What once required expensive equipment and specialized expertise is now achievable with hardware store materials.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
        {whyCards.map((card) => (
          <div key={card.title} className="card card-hover p-8">
            <div className="w-12 h-12 price-gradient rounded-xl flex items-center justify-center mb-6 text-xl font-bold text-[var(--sky-dark)]">
              {card.icon}
            </div>
            <h3 className="text-xl font-semibold mb-3">{card.title}</h3>
            <p className="text-[var(--text-muted)] text-sm leading-relaxed">
              {card.description}
            </p>
          </div>
        ))}
      </div>

      {/* Launch photo */}
      <div className="mb-16 rounded-2xl overflow-hidden">
        <Image
          src="/images/launch.png"
          alt="Heliotrope balloon launch sequence"
          width={1200}
          height={400}
          className="w-full h-auto object-cover"
          priority
        />
        <p className="text-center text-[var(--text-muted)] text-sm mt-3">
          Inflation, liftoff, and ascent of a solar balloon in the desert
        </p>
      </div>

      {/* Altitude Visualization */}
      <div className="card p-6 md:p-10">
        <h3 className="text-xl md:text-2xl font-semibold text-center mb-8">
          How High Does It Go?
        </h3>
        <div
          className="relative min-h-[500px] md:min-h-[550px] rounded-xl overflow-hidden"
          style={{
            background: "linear-gradient(180deg, #0a0015 0%, #1a0a2e 15%, #2d1b69 35%, #1a1f4e 55%, #3b82f6 75%, #60a5fa 85%, #87ceeb 92%, #90EE90 100%)",
          }}
        >
          {/* Altitude scale on left */}
          <div className="absolute left-2 md:left-4 top-6 bottom-6 flex flex-col justify-between">
            {[30, 24, 18, 12, 6, 0].map((km) => (
              <div key={km} className="text-xs text-white/60 font-mono">
                {km} km
              </div>
            ))}
          </div>

          {/* Items positioned by altitude */}
          <div className="absolute inset-0 ml-12 md:ml-16 mr-4">
            {altitudeItems.map((item, index) => {
              const topPercent = ((30 - item.km) / 30) * 85 + 5;
              return (
                <div
                  key={item.label}
                  className={`absolute flex items-center gap-3 md:gap-4 transition-all ${
                    item.highlight ? "z-10" : ""
                  }`}
                  style={{
                    top: `${topPercent}%`,
                    left: `${(index % 2) * 20 + 10}%`,
                  }}
                >
                  <div
                    className={`${
                      item.highlight
                        ? "animate-pulse drop-shadow-[0_0_15px_rgba(255,107,53,0.8)]"
                        : "opacity-80"
                    }`}
                  >
                    {item.icon}
                  </div>
                  <div
                    className={`text-xs md:text-sm font-medium px-2 py-1 rounded ${
                      item.highlight
                        ? "bg-[var(--sun-orange)] text-[var(--sky-dark)] font-bold"
                        : "bg-black/40 text-white/90"
                    }`}
                  >
                    {item.label}
                    {item.highlight && (
                      <span className="ml-2 text-[10px] md:text-xs opacity-80">24 km</span>
                    )}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Horizon line indicator */}
          <div className="absolute bottom-[8%] left-0 right-0 border-t border-dashed border-white/20" />
        </div>
      </div>
    </section>
  );
};

export default WhySection;
