const PAPER_URL = "https://journals.ametsoc.org/view/journals/atot/37/6/JTECH-D-19-0175.1.xml";

const Disclaimer = () => {
  return (
    <section id="paper" className="px-4 py-24 max-w-6xl mx-auto">
      <div className="card p-8 text-center">
        <h3 className="font-semibold mb-4">Independent Fan Project</h3>
        <p className="text-[var(--text-muted)] text-sm mb-4">
          This website is <strong className="text-[var(--text-light)]">not affiliated</strong> with Sandia National Laboratories, NASA JPL, or the research authors.
          It&apos;s an independent tribute to their remarkable open-science work.
        </p>
        <p className="text-[var(--text-muted)] text-sm mb-6">
          All technical information is derived from their peer-reviewed paper. For the official source, original figures, and complete scientific details:
        </p>
        <a
          href={PAPER_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 price-gradient text-[var(--sky-dark)] px-6 py-3 rounded-full font-semibold transition-all hover:-translate-y-0.5 hover:shadow-[0_10px_30px_rgba(255,107,53,0.3)]"
        >
          <svg
            className="w-5 h-5"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >
            <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
            <polyline points="14 2 14 8 20 8" />
            <line x1="16" y1="13" x2="8" y2="13" />
            <line x1="16" y1="17" x2="8" y2="17" />
            <polyline points="10 9 9 9 8 9" />
          </svg>
          Read the Original Paper
        </a>
        <p className="text-[var(--text-muted)] text-xs mt-6">
          Bowman et al. (2020). &quot;Multihour Stratospheric Flights with the Heliotrope Solar Hot-Air Balloon&quot;
          <br />
          <em>Journal of Atmospheric and Oceanic Technology</em>, Volume 37, pp. 1051-1066
        </p>
      </div>
    </section>
  );
};

export default Disclaimer;
