"use client";

type Star = {
  id: number;
  left: string;
  top: string;
  delay: string;
  opacity: number;
};

// Seeded pseudo-random number generator for consistent SSR/client output
const seededRandom = (seed: number) => {
  const x = Math.sin(seed) * 10000;
  return x - Math.floor(x);
};

const generateStars = (count: number): Star[] =>
  Array.from({ length: count }, (_, i) => ({
    id: i,
    left: `${seededRandom(i * 4 + 1) * 100}%`,
    top: `${seededRandom(i * 4 + 2) * 100}%`,
    delay: `${seededRandom(i * 4 + 3) * 3}s`,
    opacity: seededRandom(i * 4 + 4) * 0.5 + 0.2,
  }));

const stars = generateStars(100);

const Stars = () => {
  return (
    <div className="stars">
      {stars.map((star) => (
        <div
          key={star.id}
          className="star"
          style={{
            left: star.left,
            top: star.top,
            animationDelay: star.delay,
            opacity: star.opacity,
          }}
        />
      ))}
    </div>
  );
};

export default Stars;
