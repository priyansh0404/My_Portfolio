export default function Skills() {
  const skills = [
    "HTML",
    "CSS",
    "JavaScript",
    "React",
    "Node.js",
    "Express",
    "MongoDB",
    "TypeScript",
  ];
  return (
    <section className="py-20 mt-20 text-center px-4">
      <h2 className="text-3xl font-bold text-cyan-400 mb-8">Skills</h2>

      <div className="max-w-4xl mx-auto grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6">
        {skills.map((skill) => (
          <div
            key={skill}
            className="transform hover:-translate-y-1 transition p-1 rounded-xl"
          >
            <div className="bg-gradient-to-r from-cyan-600/20 to-blue-600/10 border border-white/5 rounded-lg p-4 h-full flex items-center justify-center">
              <span className="text-sm font-medium text-white">{skill}</span>
            </div>
          </div>
        ))}
      </div>

      <p className="mt-8 text-gray-400 text-sm">
        Comfortable across the full MERN stack. I also use TypeScript for safer,
        scalable code.
      </p>
    </section>
  );
}
