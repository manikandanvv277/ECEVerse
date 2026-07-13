import { FaMicrochip } from "react-icons/fa";

function Navbar() {
  return (
    <nav className="fixed top-0 left-0 w-full bg-slate-900/80 backdrop-blur-md border-b border-slate-700 z-50">
      <div className="max-w-7xl mx-auto flex justify-between items-center px-8 py-4">

        <div className="flex items-center gap-3">
          <FaMicrochip className="text-cyan-400 text-3xl" />
          <h1 className="text-white text-2xl font-bold">
            ECEVerse
          </h1>
        </div>

        <div className="flex gap-8 text-gray-300 font-medium">
          <a href="#" className="hover:text-cyan-400 transition">Home</a>
          <a href="#" className="hover:text-cyan-400 transition">Learning</a>
          <a href="#" className="hover:text-cyan-400 transition">Virtual Lab</a>
          <a href="#" className="hover:text-cyan-400 transition">Quiz</a>
          <a href="#" className="hover:text-cyan-400 transition">AI Assistant</a>
        </div>

      </div>
    </nav>
  );
}

export default Navbar;