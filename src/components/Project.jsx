import React from "react";

import ecommerceImage from "../assets/E-commerce platform.jpg";
import taskImage from "../assets/Task Management.png";
import dashboardImage from "../assets/Portfolio Analytics Dashboard.jpg";


const projects = [
  {
    title: "E-Commerce Platform",
    description:
      "Full-stack e-commerce solution with payment integration and real-time inventory management",
    image: ecommerceImage,
    tags: ["React", "Node.js", "MongoDB", "Stripe"],
    link: "#",
  },

  {
    title: "Task Management App",
    description:
      "Collaborative task manager with drag-and-drop interface and team collaboration features",
    image: taskImage,
    tags: ["React", "Firebase", "Tailwind CSS"],
    link: "#",
  },

  {
    title: "Portfolio Analytics Dashboard",
    description:
      "Real-time analytics dashboard for tracking portfolio performance and market trends",
    image: dashboardImage,
    tags: ["React", "D3.js", "Express", "PostgreSQL"],
    link: "#",
  },
];

export default function Projects() {
  return (
    <section id="projects" className="px-6 md:px-16 py-24 text-white">

      <h2 className="text-4xl md:text-5xl font-extrabold text-center mb-16">
        Featured Projects
      </h2>

      <div className="grid md:grid-cols-3 gap-8 max-w-7xl mx-auto">

        {projects.map((project) => (
          <div
            key={project.title}
            className="bg-white/5 border border-white/10 rounded-2xl overflow-hidden flex flex-col hover:-translate-y-1 hover:border-purple-400/40 transition-all duration-300"
          >

            <img
              src={project.image}
              alt={project.title}
              className="w-full h-56 object-cover"
            />


            <div className="p-6 flex flex-col flex-1">

              <h3 className="text-xl font-bold mb-3">
                {project.title}
              </h3>


              <p className="text-gray-300 text-sm leading-relaxed mb-5">
                {project.description}
              </p>


              <div className="flex flex-wrap gap-2 mb-6">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="text-xs font-medium px-3 py-1 rounded-full bg-purple-500/20 text-purple-200"
                  >
                    {tag}
                  </span>
                ))}
              </div>


              <a
                href={project.link}
                className="mt-auto text-purple-300 font-medium underline underline-offset-4 hover:text-pink-300 transition-colors"
              >
                View Project
              </a>

            </div>

          </div>
        ))}

      </div>

    </section>
  );
}