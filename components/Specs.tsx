type SpecItem = {
  label: string;
  value: string;
};

type SpecCard = {
  title: string;
  specs: SpecItem[];
};

const specCards: SpecCard[] = [
  {
    title: "Standard 6m Balloon",
    specs: [
      { label: "Diameter", value: "~5.8 m (19 ft)" },
      { label: "Circumference", value: "60 ft (18.3 m)" },
      { label: "Number of Gores", value: "5" },
      { label: "Envelope Mass", value: "1.2-1.3 kg" },
      { label: "Vent Hole Diameter", value: "~1 m" },
    ],
  },
  {
    title: "Flight Performance",
    specs: [
      { label: "Max Float Altitude", value: "24+ km (79,000 ft)" },
      { label: "Typical Float", value: "19-23 km" },
      { label: "Ascent Rate", value: "1.8-2.4 m/s" },
      { label: "Flight Duration", value: "10-16 hours" },
      { label: "Landing Speed", value: "<10 m/s" },
    ],
  },
  {
    title: "Payload Capacity",
    specs: [
      { label: "6m to 23 km", value: "700 g" },
      { label: "6m to 19 km", value: "1.7-1.9 kg" },
      { label: "9m to 20 km", value: "2.4 kg" },
      { label: "9m to 24 km", value: "2.3 kg" },
    ],
  },
  {
    title: "Build Specs",
    specs: [
      { label: "Material Cost", value: "~$30" },
      { label: "Build Time (2 people)", value: "3.5 hours" },
      { label: "Plastic Thickness", value: "0.31 mil (7.87 μm)" },
      { label: "Plastic Type", value: "HDPE (painter's)" },
    ],
  },
];

const Specs = () => {
  return (
    <section id="specs" className="px-4 py-24 max-w-6xl mx-auto">
      <div className="text-center mb-16">
        <span className="inline-block bg-[var(--sun-orange)]/15 text-[var(--sun-orange)] px-4 py-2 rounded-full text-sm font-medium uppercase tracking-wider mb-4">
          Technical Data
        </span>
        <h2 className="text-4xl md:text-5xl font-bold mb-4">Performance Specifications</h2>
        <p className="text-[var(--text-muted)] max-w-xl mx-auto">
          Based on 26 flights conducted by the research team over 4 years.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {specCards.map((card) => (
          <div key={card.title} className="card p-8">
            <h3 className="font-semibold mb-6">{card.title}</h3>
            <ul className="space-y-0">
              {card.specs.map((spec, index) => (
                <li
                  key={spec.label}
                  className={`flex justify-between py-3 ${
                    index < card.specs.length - 1 ? "border-b border-[var(--card-border)]" : ""
                  }`}
                >
                  <span className="text-[var(--text-muted)]">{spec.label}</span>
                  <span className="font-medium text-[var(--sun-yellow)]">{spec.value}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Specs;
