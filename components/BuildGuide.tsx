"use client";

import { useState } from "react";
import Image from "next/image";

type ViewMode = "quick" | "detailed";

type Material = {
  id: string;
  title: string;
  description: string;
};

type QuickStep = {
  num: number;
  title: string;
  description: string;
};

type DetailedStep = {
  num: number;
  title: string;
  content: React.ReactNode;
};

const materials: Material[] = [
  { id: "plastic", title: "Plastic Sheeting", description: '0.31 mil (7.87μm), 400ft × 12ft roll of clear HDPE "light-duty painter\'s plastic"' },
  { id: "tape", title: "Clear Shipping Tape", description: "~200 ft of clear packing tape (NOT dark colored)" },
  { id: "charcoal", title: "Air Float Charcoal", description: "Fine charcoal powder (pyrotechnics supply shops)" },
  { id: "paracord", title: "Paracord", description: "Strong cord for vent hole and payload rigging" },
  { id: "clips", title: "Binder Clips", description: "Or heavy books to hold plastic layers aligned" },
  { id: "tape-measure", title: "Measuring Tape", description: "For measuring gore curves accurately" },
  { id: "marker", title: "Permanent Marker", description: "To draw the gore pattern" },
  { id: "scissors", title: "Scissors / Knife", description: "Sharp cutting tool for plastic" },
];

const quickSteps: QuickStep[] = [
  { num: 1, title: "Cut the Plastic", description: "Cut five 30ft strips from painter's plastic roll, unfold to 30x12ft rectangles" },
  { num: 2, title: "Stack & Fold", description: "Fold each rectangle twice, stack all five sheets aligned perfectly" },
  { num: 3, title: "Draw the Gore", description: "Draw quarter-sine curve on top sheet using the gore formula" },
  { num: 4, title: "Cut All Layers", description: "Cut through all layers at once - you now have 5 balloon gores" },
  { num: 5, title: "Tape Together", description: "Join gores with overlapping clear tape from pole to pole" },
  { num: 6, title: "Create Vent Hole", description: "Cut ~1m opening at bottom, reinforce with paracord loop" },
  { num: 7, title: "Darken Interior", description: "Add charcoal powder inside to absorb sunlight" },
  { num: 8, title: "Attach Payload", description: "Tie rigging lines across vent hole at gore seams" },
];

const detailedSteps: DetailedStep[] = [
  {
    num: 1,
    title: "Cut and Unfold Plastic Strips",
    content: (
      <>
        <p className="text-[var(--text-muted)] mb-4">
          From your 400ft roll, cut five 30-foot strips. The plastic comes folded, so unfold each strip completely to create 30ft × 12ft rectangles.
        </p>
        <div className="tip-box">
          <strong className="text-[var(--sun-yellow)]">Tip:</strong> Work in a large indoor space like a gymnasium or warehouse. Wind is the enemy of thin plastic film.
        </div>
        <p className="text-[var(--text-muted)]">
          This gives you the material for a 6m diameter balloon (60ft circumference = 5 gores × 12ft each).
        </p>
      </>
    ),
  },
  {
    num: 2,
    title: "Fold and Stack Sheets",
    content: (
      <>
        <p className="text-[var(--text-muted)] mb-4">
          Take each 30×12ft rectangle and fold it twice:
        </p>
        <ul className="text-[var(--text-muted)] list-disc ml-6 mb-4 space-y-2">
          <li>First fold: along the longest dimension (30ft becomes 15ft)</li>
          <li>Second fold: along the shortest dimension (12ft becomes 6ft)</li>
        </ul>
        <div className="my-6 rounded-lg overflow-hidden bg-white/5 p-4">
          <Image
            src="/images/drawing.png"
            alt="Folding and cutting sequence diagram"
            width={800}
            height={300}
            className="w-full h-auto rounded"
          />
          <p className="text-center text-xs text-[var(--text-muted)] mt-2">
            Step 1: Unfold to 12×30ft → Step 2: Fold twice → Step 3: Draw &amp; cut curve → Step 4: Unfold gore
          </p>
        </div>
        <p className="text-[var(--text-muted)] mb-4">
          Stack all five folded sheets on top of each other. This is critical - all sheets must be oriented identically with edges perfectly aligned.
        </p>
        <div className="warning-box">
          <strong className="text-[var(--sun-orange)]">Critical:</strong> Use binder clips or heavy books at every corner and along midpoints. If sheets shift during cutting, your gores won&apos;t match.
        </div>
      </>
    ),
  },
  {
    num: 3,
    title: "Draw the Gore Pattern",
    content: (
      <>
        <p className="text-[var(--text-muted)] mb-4">
          On the topmost sheet, draw the gore curve. The balloon is spherical, so the curve is a quarter-sine wave defined by:
        </p>
        <div className="formula-box">
          <div className="text-xl text-[var(--sun-yellow)] mb-2 font-mono">
            w = (c / 2n) × cos(2π × l / c)
          </div>
          <div className="text-xs text-[var(--text-muted)]">
            w = width from fold axis | c = circumference (60ft) | n = number of gores (5) | l = distance from center (0 to c/4)
          </div>
        </div>
        <p className="text-[var(--text-muted)] mb-4">For a 60ft circumference, 5-gore balloon:</p>
        <ul className="text-[var(--text-muted)] list-disc ml-6 mb-4 space-y-2">
          <li>At l=0 (center): w = 6ft (gore is 12ft wide when unfolded)</li>
          <li>At l=7.5ft: w = 4.24ft</li>
          <li>At l=15ft (pole): w = 0ft</li>
        </ul>
        <div className="tip-box">
          <strong className="text-[var(--sun-yellow)]">Pro tip:</strong> Make a cardboard template for the curve if building multiple balloons. Much faster than measuring each time.
        </div>
      </>
    ),
  },
  {
    num: 4,
    title: "Cut Through All Layers",
    content: (
      <>
        <p className="text-[var(--text-muted)] mb-4">
          With your curve drawn, cut through all five stacked and folded sheets at once along the line. Sharp scissors or a utility knife work well.
        </p>
        <p className="text-[var(--text-muted)] mb-4">
          When you unfold, you&apos;ll have five identical gores, each shaped like a pointed oval - wide at the equator and tapering to points at both poles.
        </p>
        <div className="tip-box">
          <strong className="text-[var(--sun-yellow)]">Tip:</strong> Keep the cut pieces organized. Mark each gore if needed - they&apos;re easy to mix up.
        </div>
      </>
    ),
  },
  {
    num: 5,
    title: "Tape Gores Together",
    content: (
      <>
        <p className="text-[var(--text-muted)] mb-4">
          Join the gores edge-to-edge using clear shipping tape. Work from pole to pole on each seam.
        </p>
        <ul className="text-[var(--text-muted)] list-disc ml-6 mb-4 space-y-2">
          <li>Overlap each tape segment with the previous one</li>
          <li>The seam must be continuous - any gaps larger than a few cm will prevent lift</li>
          <li>Tape both inside and outside of seams for extra strength</li>
        </ul>
        <div className="warning-box">
          <strong className="text-[var(--sun-orange)]">Important:</strong> Use CLEAR tape only. Dark-colored tapes absorb extra heat and can cause seam failure during flight.
        </div>
        <p className="text-[var(--text-muted)]">
          For the top (pole), you can bunch the material together and tape it, but a better method is to cut a small &quot;cap&quot; (few tens of cm across) from leftover plastic and tape it over the pole to distribute stress.
        </p>
      </>
    ),
  },
  {
    num: 6,
    title: "Create the Bottom Vent Hole",
    content: (
      <>
        <p className="text-[var(--text-muted)] mb-4">
          The bottom must stay open - this allows inflation and crucially vents air as the balloon rises (preventing rupture from overpressure).
        </p>
        <p className="text-[var(--text-muted)] mb-4">For a 6m balloon, make the vent hole approximately 1 meter across:</p>
        <ul className="text-[var(--text-muted)] list-disc ml-6 mb-4 space-y-2">
          <li>Cut the bottom opening to size</li>
          <li>Make a loop of paracord with the same diameter as the hole</li>
          <li>Pull the lower edge of the envelope through the loop</li>
          <li>Fold the plastic over and tape it to itself around the cord</li>
        </ul>
        <div className="formula-box">
          <div className="text-xl text-[var(--sun-yellow)] mb-2 font-mono">
            Vent area ≈ 1 m² per 40 m³ volume
          </div>
          <div className="text-xs text-[var(--text-muted)]">
            Larger balloons need proportionally larger vent holes to prevent rupture
          </div>
        </div>
      </>
    ),
  },
  {
    num: 7,
    title: "Darken the Interior",
    content: (
      <>
        <p className="text-[var(--text-muted)] mb-4">
          This is what makes it work! Add charcoal powder to the interior of the envelope. The dark coating absorbs sunlight and heats the air inside.
        </p>
        <ul className="text-[var(--text-muted)] list-disc ml-6 mb-4 space-y-2">
          <li><strong>Best:</strong> &quot;Air float charcoal&quot; from pyrotechnics suppliers - sticks to plastic excellently</li>
          <li><strong>Alternative:</strong> Artist&apos;s charcoal powder - works but doesn&apos;t adhere as well</li>
        </ul>
        <div className="warning-box">
          <strong className="text-[var(--sun-orange)]">Don&apos;t skip this!</strong> A poorly darkened balloon reaches lower temperatures, resulting in slower ascent and lower float altitude. In tests, well-darkened balloons reached 20km while poorly-darkened ones only hit 18km.
        </div>
        <p className="text-[var(--text-muted)]">
          Shake the charcoal around inside the envelope to coat the inner surface. The clear plastic exterior lets sunlight in; the dark interior absorbs it.
        </p>
      </>
    ),
  },
  {
    num: 8,
    title: "Attach Payload Rigging",
    content: (
      <>
        <p className="text-[var(--text-muted)] mb-4">
          Add rigging lines for your payload by tying loops across the vent hole cord. Best attachment points are where gore tape seams meet the bottom - these are the strongest areas.
        </p>
        <p className="text-[var(--text-muted)] mb-4">
          For heavy or sensitive payloads, use a longer tether (up to 40m) to isolate instruments from balloon turbulence.
        </p>
        <div className="tip-box">
          <strong className="text-[var(--sun-yellow)]">Payload limits:</strong> A 6m heliotrope can lift 700g to ~23km. For heavier payloads, build a larger balloon (9m balloon carried 2.4kg to 20km).
        </div>
      </>
    ),
  },
  {
    num: 9,
    title: "Launch Day",
    content: (
      <>
        <p className="text-[var(--text-muted)] mb-2 font-semibold">Ideal conditions:</p>
        <ul className="text-[var(--text-muted)] list-disc ml-6 mb-4 space-y-2">
          <li>Cool, sunny day (clear skies)</li>
          <li>Surface wind less than 3 m/s (very calm)</li>
          <li>At least 30 minutes after sunrise</li>
          <li>Large open area free of snag hazards</li>
        </ul>
        <p className="text-[var(--text-muted)] mb-2 font-semibold">Inflation:</p>
        <ul className="text-[var(--text-muted)] list-disc ml-6 mb-4 space-y-2">
          <li>Lay balloon with opening upwind, top downwind</li>
          <li>Use a box fan to blow air into the opening</li>
          <li>Alternative: hold opening wide and walk back and forth (&quot;ram inflation&quot;)</li>
        </ul>
        <p className="text-[var(--text-muted)] mb-4">
          In strong sun and low wind, the balloon will lift off within minutes and gain enough lift to carry over 1kg shortly after.
        </p>
        <div className="warning-box">
          <strong className="text-[var(--sun-orange)]">Stay mobile:</strong> Walk or run beneath the balloon for a few minutes after release. If it briefly loses lift, catch the payload briefly and it will regain buoyancy.
        </div>
      </>
    ),
  },
];

const MaterialCheckbox = ({ material }: { material: Material }) => {
  const [checked, setChecked] = useState(false);

  return (
    <div className="card p-5 flex gap-4 items-start">
      <button
        type="button"
        onClick={() => setChecked(!checked)}
        className={`w-6 h-6 border-2 border-[var(--sun-orange)] rounded-md flex-shrink-0 flex items-center justify-center cursor-pointer transition-all ${
          checked ? "bg-[var(--sun-orange)]" : ""
        }`}
      >
        <svg
          className={`w-3.5 h-3.5 stroke-[var(--sky-dark)] transition-opacity ${
            checked ? "opacity-100" : "opacity-0"
          }`}
          viewBox="0 0 24 24"
          fill="none"
          strokeWidth="3"
        >
          <polyline points="20 6 9 17 4 12" />
        </svg>
      </button>
      <div>
        <h4 className="text-sm font-semibold mb-1">{material.title}</h4>
        <p className="text-xs text-[var(--text-muted)]">{material.description}</p>
      </div>
    </div>
  );
};

const StepAccordion = ({ step, isOpen, onToggle }: { step: DetailedStep; isOpen: boolean; onToggle: () => void }) => {
  return (
    <div className={`step relative pl-16 md:pl-20 pb-12 last:pb-0 ${isOpen ? "step-open" : ""}`}>
      {/* Step number */}
      <div className="absolute left-0 w-12 h-12 bg-[var(--sky-dark)] border-2 border-[var(--sun-orange)] rounded-full flex items-center justify-center font-bold text-[var(--sun-yellow)]">
        {step.num}
      </div>

      <div className="card overflow-hidden">
        <button
          type="button"
          onClick={onToggle}
          className="w-full p-6 flex justify-between items-center text-left hover:bg-white/[0.02] transition-colors"
        >
          <h3 className="font-semibold">{step.title}</h3>
          <svg
            className="toggle-icon w-6 h-6 transition-transform"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >
            <polyline points="6 9 12 15 18 9" />
          </svg>
        </button>
        <div className="step-body">{step.content}</div>
      </div>
    </div>
  );
};

const BuildGuide = () => {
  const [viewMode, setViewMode] = useState<ViewMode>("quick");
  const [openSteps, setOpenSteps] = useState<Set<number>>(new Set([1]));

  const toggleStep = (stepNum: number) => {
    const newOpenSteps = new Set(openSteps);
    if (newOpenSteps.has(stepNum)) {
      newOpenSteps.delete(stepNum);
    } else {
      newOpenSteps.add(stepNum);
    }
    setOpenSteps(newOpenSteps);
  };

  return (
    <section id="guide" className="px-4 py-24 max-w-6xl mx-auto">
      <div className="text-center mb-16">
        <span className="inline-block bg-[var(--sun-orange)]/15 text-[var(--sun-orange)] px-4 py-2 rounded-full text-sm font-medium uppercase tracking-wider mb-4">
          Build Guide
        </span>
        <h2 className="text-4xl md:text-5xl font-bold mb-4">How to Build Your Own</h2>
        <p className="text-[var(--text-muted)] max-w-xl mx-auto">
          From hardware store to stratosphere. Choose your view below.
        </p>
      </div>

      {/* View toggle */}
      <div className="card p-8 mb-12 flex flex-col md:flex-row gap-6 items-center" style={{ background: "linear-gradient(135deg, rgba(255,107,53,0.1), rgba(255,200,87,0.05))" }}>
        <div className="flex-1 text-center md:text-left">
          <h3 className="text-xl font-semibold mb-2">Two Ways to Learn</h3>
          <p className="text-[var(--text-muted)]">Quick overview for the curious, or detailed steps for the builder.</p>
        </div>
        <div className="flex bg-[var(--card-bg)] rounded-full p-1 border border-[var(--card-border)]">
          <button
            type="button"
            onClick={() => setViewMode("quick")}
            className={`px-6 py-3 rounded-full text-sm font-medium transition-all ${
              viewMode === "quick"
                ? "bg-[var(--sun-orange)] text-[var(--sky-dark)]"
                : "text-[var(--text-muted)]"
            }`}
          >
            Quick Overview
          </button>
          <button
            type="button"
            onClick={() => setViewMode("detailed")}
            className={`px-6 py-3 rounded-full text-sm font-medium transition-all ${
              viewMode === "detailed"
                ? "bg-[var(--sun-orange)] text-[var(--sky-dark)]"
                : "text-[var(--text-muted)]"
            }`}
          >
            Full Guide
          </button>
        </div>
      </div>

      {/* Quick View */}
      {viewMode === "quick" && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {quickSteps.map((step) => (
            <div key={step.num} className="card p-6 text-center relative">
              <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-7 h-7 bg-[var(--sun-orange)] text-[var(--sky-dark)] rounded-full flex items-center justify-center font-bold text-sm">
                {step.num}
              </div>
              <h4 className="font-semibold mt-2 mb-2">{step.title}</h4>
              <p className="text-xs text-[var(--text-muted)]">{step.description}</p>
            </div>
          ))}
        </div>
      )}

      {/* Detailed View */}
      {viewMode === "detailed" && (
        <>
          {/* Materials */}
          <div className="mb-12">
            <h3 className="text-xl font-semibold mb-6">Materials Checklist</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {materials.map((material) => (
                <MaterialCheckbox key={material.id} material={material} />
              ))}
            </div>
          </div>

          {/* Steps */}
          <div className="relative">
            {/* Timeline line */}
            <div
              className="absolute left-6 top-0 bottom-0 w-0.5"
              style={{ background: "linear-gradient(180deg, var(--sun-orange), var(--sun-yellow), transparent)" }}
            />

            {detailedSteps.map((step) => (
              <StepAccordion
                key={step.num}
                step={step}
                isOpen={openSteps.has(step.num)}
                onToggle={() => toggleStep(step.num)}
              />
            ))}
          </div>
        </>
      )}
    </section>
  );
};

export default BuildGuide;
