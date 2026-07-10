import React from "react";
import { TypeAnimation } from "react-type-animation";
import homePhoto from "../assets/Home photo.jpeg";

export default function Hero() {
  return (
    <section
      id="home"
      className="min-h-screen flex items-center justify-center px-6 md:px-16 pt-24 pb-16 text-white scroll-mt-24"
    >
      <div className="max-w-5xl mx-auto text-center">

        {/* Profile Image */}
        <div className="flex justify-center mb-8">
          <img
            src={homePhoto}
            alt="Success Johnson"
            className="w-64 h-64 md:w-80 md:h-80 object-cover rounded-full"
          />
        </div>


        {/* Typewriter Role */}
        <h2 className="text-3xl md:text-5xl font-extrabold">

          <TypeAnimation
            sequence={[
              "Frontend Developer",
              2000,
              "React Developer",
              2000,
              "UI/UX Designer",
              2000,
            ]}
            speed={50}
            repeat={Infinity}
            className="
              bg-gradient-to-r 
              from-purple-400 
              via-pink-500 
              to-blue-400 
              bg-clip-text 
              text-transparent
            "
          />

        </h2>


        {/* Description */}
        <p className="mt-8 text-gray-400 text-lg leading-8 max-w-3xl mx-auto">

          I design and build modern, responsive, and user-friendly web
          applications using React.js, JavaScript, TypeScript, Node.js,
          and modern frontend technologies. My goal is to create beautiful
          digital experiences that solve real-world problems.

        </p>


        {/* Buttons */}
        <div className="flex justify-center flex-wrap gap-4 mt-10">

          <a
            href="#projects"
            className="
            px-8 py-4 rounded-full
            bg-gradient-to-r 
            from-purple-500 
            to-pink-500
            font-semibold
            hover:scale-105
            transition duration-300
            "
          >
            View Projects
          </a>


          <a
            href="#contact"
            className="
            px-8 py-4 rounded-full
            border border-purple-400
            hover:bg-purple-500/20
            transition duration-300
            "
          >
            Hire Me
          </a>

        </div>


        {/* Tech Stack */}
        <div className="flex justify-center flex-wrap gap-3 mt-12">

          {[
            "React",
            "JavaScript",
            "TypeScript",
            "Node.js",
            "Express",
            "UI/UX",
          ].map((tech) => (

            <span
              key={tech}
              className="
              px-4 py-2
              rounded-full
              bg-white/5
              border border-white/10
              text-gray-300
              "
            >
              {tech}
            </span>

          ))}

        </div>


      </div>
    </section>
  );
}