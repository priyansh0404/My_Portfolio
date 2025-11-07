import { motion } from "framer-motion";

export default function Projects() {
  const projects = [
    {
      name: "Task Manager",
      desc: "A MERN app for managing daily tasks.",
      tags: ["React", "Node", "MongoDB"],
    },
    {
      name: "E-commerce App",
      desc: "Full stack e-commerce with JWT auth.",
      tags: ["Express", "Stripe", "JWT"],
    },
    {
      name: "Blog Platform",
      desc: "Blog app with CRUD and role-based access.",
      tags: ["MERN", "Roles", "Auth"],
    },
  ];

  return (
    <section className="py-20 mt-24 text-center max-w-6xl mx-auto px-4">
      <h2 className="text-3xl font-bold text-cyan-400 mb-10">Projects</h2>

      <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-8">
        {projects.map((p) => (
          <motion.div
            key={p.name}
            whileHover={{ scale: 1.03 }}
            className="relative bg-gradient-to-br from-white/5 to-white/3 rounded-2xl p-1"
          >
            <div className="bg-black/60 rounded-2xl p-6 h-full flex flex-col justify-between">
              <div>
                <h3 className="text-xl font-semibold mb-2 text-white">
                  {p.name}
                </h3>
                <p className="text-gray-400 mb-4 text-sm">{p.desc}</p>
                <div className="flex flex-wrap gap-2">
                  {p.tags.map((t) => (
                    <span
                      key={t}
                      className="text-xs px-2 py-1 rounded-full bg-white/5 text-gray-300"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-6 flex items-center justify-between">
                <a
                  href="#"
                  className="inline-flex items-center gap-2 bg-cyan-500 text-gray-900 px-4 py-2 rounded-lg font-semibold shadow hover:bg-cyan-400"
                >
                  View Project
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-4 w-4"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M17 8l4 4m0 0l-4 4m4-4H3"
                    />
                  </svg>
                </a>
                <span className="text-xs text-gray-400">
                  Case study • 3–6 hrs
                </span>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
