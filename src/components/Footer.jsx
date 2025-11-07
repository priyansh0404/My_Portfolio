export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="py-8 text-center text-gray-400 border-t border-gray-800 mt-10">
      <div className="max-w-6xl mx-auto px-4">
        <div className="mb-3">© {year} Priyanshu Prakash</div>
        <div className="flex items-center justify-center gap-4 text-gray-400 mb-3">
          <a href="#" className="hover:text-white">
            GitHub
          </a>
          <a href="#" className="hover:text-white">
            LinkedIn
          </a>
        </div>
        <div className="text-sm text-gray-500">
          Built with <span className="text-cyan-400">React & Tailwind CSS</span>
        </div>
      </div>
    </footer>
  );
}
