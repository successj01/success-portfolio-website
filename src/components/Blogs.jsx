import React from "react";

const blogs = [
  {
    title: "Building Modern React Applications",
    date: "July 2026",
    category: "React",
    description:
      "Learn how I build scalable React applications using reusable components, clean architecture, and modern development practices.",
    tags: ["React", "JavaScript", "Frontend"],
    link: "#",
  },
  {
    title: "Understanding JavaScript Fundamentals",
    date: "June 2026",
    category: "JavaScript",
    description:
      "A deep dive into JavaScript concepts including ES6+, async programming, APIs, and writing better code.",
    tags: ["JavaScript", "ES6", "Programming"],
    link: "#",
  },
  {
    title: "Creating Responsive UI Designs",
    date: "May 2026",
    category: "UI/UX Design",
    description:
      "How to design beautiful responsive interfaces using modern UI principles, accessibility, and user experience strategies.",
    tags: ["UI/UX", "Figma", "CSS"],
    link: "#",
  },
];

export default function Blogs() {
  return (
    <section id="blogs" className="px-6 md:px-16 py-24 text-white">

      <h2 className="text-4xl md:text-5xl font-extrabold text-center mb-16">
        Latest Blogs
      </h2>


      <div className="grid md:grid-cols-3 gap-8 max-w-7xl mx-auto">

        {blogs.map((blog) => (
          <article
            key={blog.title}
            className="bg-white/5 border border-white/10 rounded-2xl p-6 hover:-translate-y-2 hover:border-purple-400/50 transition-all duration-300"
          >

            {/* Category */}
            <span className="inline-block px-4 py-1 rounded-full text-sm bg-purple-500/20 text-purple-300 mb-4">
              {blog.category}
            </span>


            {/* Title */}
            <h3 className="text-2xl font-bold mb-3">
              {blog.title}
            </h3>


            {/* Date */}
            <p className="text-sm text-gray-400 mb-4">
              {blog.date}
            </p>


            {/* Description */}
            <p className="text-gray-300 leading-relaxed mb-6">
              {blog.description}
            </p>


            {/* Tags */}
            <div className="flex flex-wrap gap-2 mb-6">
              {blog.tags.map((tag) => (
                <span
                  key={tag}
                  className="px-3 py-1 rounded-full text-xs bg-pink-500/20 text-pink-300"
                >
                  #{tag}
                </span>
              ))}
            </div>


            {/* Read More */}
            <a
              href={blog.link}
              className="text-purple-300 font-semibold hover:text-pink-300 transition"
            >
              Read Article →
            </a>

          </article>
        ))}

      </div>

    </section>
  );
}