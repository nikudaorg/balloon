"use client";

type NavLink = {
  href: string;
  label: string;
};

const navLinks: NavLink[] = [
  { href: "#why", label: "Why Build One" },
  { href: "#guide", label: "Build Guide" },
  { href: "#specs", label: "Specifications" },
  { href: "#paper", label: "Research" },
];

const Navigation = () => {
  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const target = document.querySelector(href);
    target?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <nav className="fixed top-0 w-full px-4 py-6 md:px-8 flex justify-between items-center z-50 bg-gradient-to-b from-[#0a0e27]/95 to-transparent">
      <div className="flex items-center gap-2 text-[var(--sun-yellow)] font-semibold text-lg">
        <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[var(--sun-yellow)] to-[var(--sun-orange)] shadow-[0_0_20px_rgba(255,200,87,0.4)]" />
        The Balloon
      </div>
      <ul className="hidden md:flex gap-8 list-none">
        {navLinks.map((link) => (
          <li key={link.href}>
            <a
              href={link.href}
              onClick={(e) => handleClick(e, link.href)}
              className="text-[var(--text-muted)] text-sm font-medium hover:text-[var(--sun-yellow)] transition-colors"
            >
              {link.label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
};

export default Navigation;
