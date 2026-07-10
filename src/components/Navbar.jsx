import React, { useState } from "react";
import logo from "../assets/s-tech icon.webp";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const links = [
    { name: "Home", id: "home" },
    { name: "About", id: "about" },
    { name: "Projects", id: "projects" },
    { name: "Blogs", id: "blogs" },
    { name: "Contact", id: "contact" },
  ];

  return (
    <header className="fixed top-0 left-0 w-full z-50 bg-[#0f071c]/80 backdrop-blur-md border-b border-white/10">

      <nav className="flex items-center justify-between px-6 md:px-16 py-5">

        {/* Logo */}
        <a
          href="#home"
          className="flex items-center gap-3"
        >
          <img
            src={logo}
            alt="Success-Tech Logo"
            className="w-12 h-12 object-contain"
          />

          <span className="text-2xl font-extrabold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
            Success-Tech
          </span>
        </a>


        {/* Desktop Menu */}
        <ul className="hidden md:flex items-center gap-10">

          {links.map((link) => (
            <li key={link.id}>

              <a
                href={`#${link.id}`}
                className="
                relative
                text-gray-300
                font-medium
                hover:text-white
                transition-all
                duration-300
                group
                "
              >

                {link.name}

                {/* Hover underline */}
                <span
                  className="
                  absolute
                  left-0
                  -bottom-2
                  h-[2px]
                  w-0
                  bg-gradient-to-r
                  from-purple-500
                  to-pink-500
                  group-hover:w-full
                  transition-all
                  duration-300
                  "
                ></span>

              </a>

            </li>
          ))}

        </ul>



        {/* Mobile Button */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="md:hidden flex flex-col gap-1.5"
        >

          <span
            className={`w-7 h-0.5 bg-white transition ${
              menuOpen ? "rotate-45 translate-y-2" : ""
            }`}
          />

          <span
            className={`w-7 h-0.5 bg-white transition ${
              menuOpen ? "opacity-0" : ""
            }`}
          />

          <span
            className={`w-7 h-0.5 bg-white transition ${
              menuOpen ? "-rotate-45 -translate-y-2" : ""
            }`}
          />

        </button>



        {/* Mobile Menu */}
        {menuOpen && (

          <div
            className="
            absolute
            top-full
            left-0
            w-full
            bg-[#0f071c]
            border-b
            border-white/10
            md:hidden
            "
          >

            <ul className="flex flex-col items-center gap-7 py-8">

              {links.map((link) => (

                <li key={link.id}>

                  <a
                    href={`#${link.id}`}
                    onClick={() => setMenuOpen(false)}
                    className="
                    text-gray-300
                    text-lg
                    hover:text-white
                    transition
                    "
                  >
                    {link.name}
                  </a>

                </li>

              ))}

            </ul>

          </div>

        )}

      </nav>

    </header>
  );
}