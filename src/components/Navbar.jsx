import { useState } from "react";
import { Menu, X } from "lucide-react";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  const links = [
  "Home",
  "About",
  "Coding",
  "Education",
  "Experience",
  "Skills",
  "Projects",
  "Achievements",
  "Resume",
  "Contact",
];

  return (
    <nav className="fixed top-0 left-0 w-full bg-slate-950/85 backdrop-blur-xl z-50 border-b border-slate-800">
      <div className="max-w-7xl mx-auto flex justify-between items-center px-6 py-4">
        <h1 className="text-2xl font-bold text-cyan-400">
          Ashish<span className="text-white">.</span>
        </h1>

        <ul className="hidden lg:flex gap-5 text-sm text-gray-300">
          {links.map((link) => (
            <li key={link}>
              <a
                href={link === "Resume" ? "/?view=resume" : `#${link.toLowerCase()}`}
                target={link === "Resume" ? "_blank" : undefined}
                rel={link === "Resume" ? "noopener noreferrer" : undefined}
                className="hover:text-cyan-400 duration-300"
              >
                {link}
              </a>
            </li>
          ))}
        </ul>

        <button
          aria-label={menuOpen ? "Close navigation" : "Open navigation"}
          aria-expanded={menuOpen}
          className="lg:hidden text-white"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <X /> : <Menu />}
        </button>
      </div>

      {menuOpen && (
        <div className="lg:hidden bg-slate-800 px-6 pb-4">
          {links.map((link) => (
            <a
              key={link}
              href={link === "Resume" ? "/?view=resume" : `#${link.toLowerCase()}`}
                target={link === "Resume" ? "_blank" : undefined}
                rel={link === "Resume" ? "noopener noreferrer" : undefined}
              className="block py-3 text-white hover:text-cyan-400"
              onClick={() => setMenuOpen(false)}
            >
              {link}
            </a>
          ))}
        </div>
      )}
    </nav>
  );
};

export default Navbar;