import { NavLink } from "react-router-dom";
import { useState } from "react";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 w-full z-50 bg-black/60 backdrop-blur-md">
      <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
        <NavLink to="/" className="text-xl font-bold text-cyan-400">
          Home
        </NavLink>

        <nav className="hidden md:flex gap-6 text-gray-300 items-center">
          <NavLink
            to="/about"
            className={({ isActive }) =>
              isActive ? "text-cyan-400" : "hover:text-white"
            }
          >
            About
          </NavLink>
          <NavLink
            to="/skills"
            className={({ isActive }) =>
              isActive ? "text-cyan-400" : "hover:text-white"
            }
          >
            Skills
          </NavLink>
          <NavLink
            to="/projects"
            className={({ isActive }) =>
              isActive ? "text-cyan-400" : "hover:text-white"
            }
          >
            Projects
          </NavLink>
          <NavLink
            to="/contact"
            className={({ isActive }) =>
              isActive ? "text-cyan-400" : "hover:text-white"
            }
          >
            Contact
          </NavLink>
          <a
            href="/resume.pdf"
            target="_blank"
            rel="noreferrer"
            className="bg-cyan-500 px-4 py-2 rounded-lg text-gray-900 font-semibold"
          >
            Resume
          </a>
        </nav>

        {/* Mobile toggle */}
        <div className="md:hidden">
          <button
            onClick={() => setOpen(!open)}
            className="p-2 rounded-md border border-white/6"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-6 w-6 text-gray-200"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              {open ? (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              ) : (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              )}
            </svg>
          </button>
        </div>
      </div>

      {open && (
        <div className="md:hidden bg-black/60 border-t border-white/5">
          <div className="px-6 py-4 flex flex-col gap-3 text-gray-200">
            <NavLink
              to="/about"
              onClick={() => setOpen(false)}
              className={({ isActive }) =>
                isActive ? "text-cyan-400" : "hover:text-white"
              }
            >
              About
            </NavLink>
            <NavLink
              to="/skills"
              onClick={() => setOpen(false)}
              className={({ isActive }) =>
                isActive ? "text-cyan-400" : "hover:text-white"
              }
            >
              Skills
            </NavLink>
            <NavLink
              to="/projects"
              onClick={() => setOpen(false)}
              className={({ isActive }) =>
                isActive ? "text-cyan-400" : "hover:text-white"
              }
            >
              Projects
            </NavLink>
            <NavLink
              to="/contact"
              onClick={() => setOpen(false)}
              className={({ isActive }) =>
                isActive ? "text-cyan-400" : "hover:text-white"
              }
            >
              Contact
            </NavLink>
            <a
              href="/resume.pdf"
              target="_blank"
              rel="noreferrer"
              className="bg-cyan-500 px-4 py-2 rounded-lg text-gray-900 font-semibold w-max"
            >
              Resume
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
