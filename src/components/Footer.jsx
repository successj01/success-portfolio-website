import React from "react";

export default function Footer() {
  return (
    <footer className="bg-[#0f071c] border-t border-white/10 px-6 md:px-16 py-10 text-white">

      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">

        {/* Logo */}
        <h2 className="text-2xl font-extrabold bg-gradient-to-r from-purple-400 to-pink-500 bg-clip-text text-transparent">
          Success-Tech
        </h2>


        {/* Copyright */}
        <p className="text-gray-400 text-sm text-center">
          © {new Date().getFullYear()} Success-Tech. Built with passion and clean code.
        </p>


        {/* Social Links */}
        <div className="flex items-center gap-5">

          <a
            href="https://github.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-gray-400 hover:text-white transition"
          >
            GitHub
          </a>

          <a
            href="https://www.linkedin.com/in/success-johnson-tech"
            target="_blank"
            rel="noopener noreferrer"
            className="text-gray-400 hover:text-white transition"
          >
            LinkedIn
          </a>

          <a
            href="https://wa.me/234XXXXXXXXXX"
            target="_blank"
            rel="noopener noreferrer"
            className="text-gray-400 hover:text-white transition"
          >
            WhatsApp
          </a>

        </div>

      </div>

    </footer>
  );
}