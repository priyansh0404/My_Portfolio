import { motion } from "framer-motion";
import { NavLink } from "react-router-dom";

export default function Home() {
  return (
    <motion.section
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="flex flex-col items-center justify-center h-screen text-center"
    >
      <h1 className="text-5xl font-bold mb-4">Hi, I'm <span className="text-cyan-400">Priyanshu Prakash</span></h1>
      <p className="text-lg text-gray-400 mb-6">Full Stack (MERN) Developer</p>
      <NavLink to="/projects" className="bg-cyan-500 text-gray-900 px-6 py-3 rounded-xl shadow hover:bg-cyan-400" >View My Work</NavLink>
    </motion.section>
  );
}
