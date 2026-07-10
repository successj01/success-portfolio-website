import React from "react";

const skills = [
  { name: "React & Next.js", level: 90 },
  { name: "JavaScript / TypeScript", level: 85 },
  { name: "Node.js & Express", level: 80 },
  { name: "Database Design", level: 75 },
  { name: "UI / UX Design", level: 70 },
];

const stats = [
  {
    value: "3+",
    label: "Years Experience",
  },
  {
    value: "50+",
    label: "Projects Completed",
  },
  {
    value: "15+",
    label: "Happy Clients",
  },
  {
    value: "100%",
    label: "Commitment",
  },
];

export default function About() {
  return (
    <section
      id="about"
      className="scroll-mt-24 px-6 md:px-16 py-24 text-white"
    >
      <div className="max-w-7xl mx-auto">

        {/* Section Heading */}
        <div className="text-center mb-16">

          <p className="text-purple-400 font-semibold uppercase tracking-widest">
            About Me
          </p>

          <h2 className="text-4xl md:text-5xl font-extrabold mt-3">
            Passionate About Building
            <span className="bg-gradient-to-r from-purple-400 to-pink-500 bg-clip-text text-transparent">
              {" "}Digital Experiences
            </span>
          </h2>

          <p className="max-w-3xl mx-auto mt-6 text-gray-400 text-lg leading-relaxed">
            I'm Success Johnson, a Frontend Developer and UI/UX Designer who
            enjoys building beautiful, responsive, and high-performance web
            applications. I love transforming ideas into digital products that
            are fast, scalable, and user-friendly.
          </p>

        </div>

        <div className="grid lg:grid-cols-2 gap-16 items-start">

          {/* Left Side */}
          <div>

            <h3 className="text-3xl font-bold mb-6">
              Who I Am
            </h3>

            <p className="text-gray-300 leading-8 mb-6">
              I specialize in React.js, JavaScript, TypeScript, and modern web
              technologies. My passion is creating intuitive interfaces,
              writing clean code, and delivering exceptional user experiences.
            </p>

            <p className="text-gray-300 leading-8 mb-10">
              Whether it's a portfolio website, dashboard, e-commerce platform,
              church website, or business application, I enjoy solving problems
              through technology and continuously learning new tools to improve
              my craft.
            </p>

            {/* Statistics */}
            <div className="grid grid-cols-2 gap-5">

              {stats.map((stat) => (
                <div
                  key={stat.label}
                  className="bg-white/5 border border-white/10 rounded-2xl p-6 hover:border-purple-500 transition duration-300"
                >
                  <h3 className="text-4xl font-extrabold bg-gradient-to-r from-purple-400 to-pink-500 bg-clip-text text-transparent">
                    {stat.value}
                  </h3>

                  <p className="text-gray-400 mt-2">
                    {stat.label}
                  </p>
                </div>
              ))}

            </div>

          </div>

          {/* Right Side */}
          <div>

            <h3 className="text-3xl font-bold mb-8">
              Skills & Technologies
            </h3>

            <div className="space-y-8">

              {skills.map((skill) => (
                <div key={skill.name}>

                  <div className="flex justify-between mb-2">

                    <span className="font-medium text-lg">
                      {skill.name}
                    </span>

                    <span className="text-purple-300 font-semibold">
                      {skill.level}%
                    </span>

                  </div>

                  <div className="w-full h-3 rounded-full bg-gray-700 overflow-hidden">

                    <div
                      className="h-full rounded-full bg-gradient-to-r from-purple-500 to-pink-500 transition-all duration-700"
                      style={{
                        width: `${skill.level}%`,
                      }}
                    ></div>

                  </div>

                </div>
              ))}

            </div>

          </div>

        </div>

      </div>
    </section>
  );
}