import React, { useState } from "react";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };


  const handleSubmit = (e) => {
    e.preventDefault();

    console.log(formData);

    alert("Message sent successfully!");

    setFormData({
      name: "",
      email: "",
      message: "",
    });
  };


  return (
    <section
      id="contact"
      className="px-6 md:px-16 py-24 text-white"
    >

      <h2 className="text-4xl md:text-5xl font-extrabold text-center mb-5">
        Let's Work Together
      </h2>

      <p className="text-gray-400 text-center max-w-2xl mx-auto mb-16">
        Have a project idea, collaboration, or job opportunity?
        Feel free to reach out. I would love to create something amazing with you.
      </p>


      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12">


        {/* Contact Information */}
        <div className="bg-white/5 border border-white/10 rounded-2xl p-8">

          <h3 className="text-2xl font-bold mb-6">
            Contact Information
          </h3>


          <div className="space-y-5 text-gray-300">

            <p>
              📧 Email:
              <span className="text-purple-300 ml-2">
                success.s.johnson@gmail.com
              </span>
            </p>


            <p>
              📍 Location:
              <span className="text-purple-300 ml-2">
                Nigeria
              </span>
            </p>


            <p>
              💼 Available For:
              <span className="text-purple-300 ml-2">
                Frontend & Full-Stack Projects
              </span>
            </p>

          </div>


          {/* Social Links */}
          <div className="flex gap-4 mt-8">

            <a
             href="https://github.com/successj01"
             target="_blank"
             rel="noopener noreferrer"
             className="px-4 py-2 rounded-lg bg-purple-500/20 hover:bg-purple-500 transition"
            >
               GitHub
          </a>

            <a
             href="https://www.linkedin.com/in/success-johnson-tech"
             target="_blank"
             rel="noopener noreferrer"
             className="px-4 py-2 rounded-lg bg-purple-500/20 hover:bg-purple-500 transition"
            >
             LinkedIn
           </a>

            <a
              href="https://wa.me/2348089514869"
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2 rounded-lg bg-purple-500/20 hover:bg-purple-500 transition"
            >
              Whatsapp
            </a>

          </div>

        </div>



        {/* Contact Form */}
        <form
          onSubmit={handleSubmit}
          className="bg-white/5 border border-white/10 rounded-2xl p-8"
        >

          <h3 className="text-2xl font-bold mb-6">
            Send Me A Message
          </h3>


          <input
            type="text"
            name="name"
            placeholder="Your Name"
            value={formData.name}
            onChange={handleChange}
            className="w-full mb-4 px-4 py-3 rounded-lg bg-black/20 border border-white/10 text-white outline-none focus:border-purple-400"
            required
          />


          <input
            type="email"
            name="email"
            placeholder="Your Email"
            value={formData.email}
            onChange={handleChange}
            className="w-full mb-4 px-4 py-3 rounded-lg bg-black/20 border border-white/10 text-white outline-none focus:border-purple-400"
            required
          />


          <textarea
            name="message"
            rows="5"
            placeholder="Your Message"
            value={formData.message}
            onChange={handleChange}
            className="w-full mb-6 px-4 py-3 rounded-lg bg-black/20 border border-white/10 text-white outline-none focus:border-purple-400"
            required
          />


          <button
            type="submit"
            className="w-full py-3 rounded-lg font-semibold bg-gradient-to-r from-purple-500 to-pink-500 hover:opacity-90 transition"
          >
            Send Message
          </button>


        </form>


      </div>

    </section>
  );
}