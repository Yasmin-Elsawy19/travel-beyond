import { Link } from "react-router-dom";
import { useState } from "react";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-slate-950/80 backdrop-blur-md">
      <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-4">
        <Link
          to="/"
          className="text-2xl font-bold text-white"
        >
          Wander<span className="text-cyan-400">Egypt</span>
        </Link>

        {/* Desktop Menu */}
        <ul className="hidden md:flex gap-8 text-slate-200">
          <li>
            <Link
              to="/"
              className="hover:text-cyan-400 transition"
            >
              Home
            </Link>
          </li>

          <li>
            <Link
              to="/destinations"
              className="hover:text-cyan-400 transition"
            >
              Destinations
            </Link>
          </li>

          <li>
            <Link
              to="/map"
              className="hover:text-cyan-400 transition"
            >
              Explore Map
            </Link>
          </li>

          <li>
            <Link
              to="/favorites"
              className="hover:text-cyan-400 transition"
            >
              Favorites
            </Link>
          </li>

          <li>
            <Link
              to="/my-trip"
              className="hover:text-cyan-400 transition"
            >
              My Trip
            </Link>
          </li>
        </ul>

        {/* Mobile Button */}
        <button
          className="md:hidden text-white text-3xl"
          onClick={() =>
            setMenuOpen(!menuOpen)
          }
        >
          {menuOpen ? "✕" : "☰"}
        </button>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden bg-slate-900 border-t border-slate-800">
          <ul className="flex flex-col px-6 py-4 gap-4 text-white">
            <li>
              <Link
                to="/"
                onClick={() => setMenuOpen(false)}
              >
                Home
              </Link>
            </li>

            <li>
              <Link
                to="/destinations"
                onClick={() => setMenuOpen(false)}
              >
                Destinations
              </Link>
            </li>

            <li>
              <Link
                to="/map"
                onClick={() => setMenuOpen(false)}
              >
                Explore Map
              </Link>
            </li>

            <li>
              <Link
                to="/favorites"
                onClick={() => setMenuOpen(false)}
              >
                Favorites
              </Link>
            </li>

            <li>
              <Link
                to="/my-trip"
                onClick={() => setMenuOpen(false)}
              >
                My Trip
              </Link>
            </li>
          </ul>
        </div>
      )}
    </nav>
  );
};

export default Navbar;