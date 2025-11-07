import { motion } from "framer-motion";
import { NavLink } from "react-router-dom";

export default function About() {
  return (
    <motion.section
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="max-w-4xl mx-auto mt-52 bg-white/5 backdrop-blur-lg rounded-2xl shadow-lg p-6"
    >
      <div className="md:flex md:items-center gap-8">
        <div className="flex-shrink-0 mb-6 md:mb-0">
          <div className="w-36 h-36 rounded-full bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center text-3xl font-bold text-black">
            <img className="w-40 h-52 rounded-full" src="../public/dp.jpg" alt="profile" />
          </div>
        </div>

        <div className="text-center md:text-left">
          <h2 className="text-3xl font-bold mb-4 text-cyan-400">About Me</h2>
          <p className="text-gray-300 leading-relaxed">
            I'm a passionate MERN Stack Developer who enjoys building scalable
            and beautiful web applications. I love turning complex problems into
            elegant, intuitive solutions. I focus on clean UI, solid API design,
            and developer experience.
          </p>

          <div className="mt-6 flex items-center justify-center md:justify-start gap-4">
            <NavLink
              to="/projects"
              className="bg-cyan-500 text-gray-900 px-4 py-2 rounded-lg font-semibold"
            >
              See Projects
            </NavLink>
            <NavLink to="/contact" className="text-gray-300 underline">
              Get in touch
            </NavLink>
          </div>
        </div>
      </div>
    </motion.section>
  );
}
