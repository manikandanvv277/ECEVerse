import { motion } from "framer-motion";
import { Cpu } from "lucide-react";

function Navbar() {
  return (
    <motion.nav
      initial={{ y: -80 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.7 }}
      className="fixed top-0 left-0 w-full z-50 backdrop-blur-xl bg-slate-950/80 border-b border-slate-800"
    >
      <div className="w-full max-w-screen-2xl mx-auto px-8 lg:px-16 xl:px-24">

        <div className="flex items-center justify-between h-24">

          {/* Logo */}
          <div className="flex items-center gap-4 cursor-pointer">

            <div className="w-14 h-14 rounded-2xl bg-cyan-500/20 flex items-center justify-center">
              <Cpu
                size={34}
                className="text-cyan-400"
                strokeWidth={2.5}
              />
            </div>

            <h1 className="text-4xl font-bold tracking-wide">
              <span className="text-white">ECE</span>
              <span className="text-cyan-400">Verse</span>
            </h1>

          </div>

          {/* Navigation */}
          <ul className="hidden lg:flex items-center gap-12 text-gray-300 font-medium text-lg">

            <li className="hover:text-cyan-400 transition duration-300 cursor-pointer">
              Home
            </li>

            <li className="hover:text-cyan-400 transition duration-300 cursor-pointer">
              Learning
            </li>

            <li className="hover:text-cyan-400 transition duration-300 cursor-pointer">
              Virtual Lab
            </li>

            <li className="hover:text-cyan-400 transition duration-300 cursor-pointer">
              AI Assistant
            </li>

            <li className="hover:text-cyan-400 transition duration-300 cursor-pointer">
              Placement
            </li>

          </ul>

          {/* Get Started Button */}
          <button className="bg-cyan-500 hover:bg-cyan-400 text-white px-8 py-3 rounded-xl font-semibold transition-all duration-300 hover:scale-105 shadow-lg shadow-cyan-500/20">
            Get Started
          </button>

        </div>

      </div>
    </motion.nav>
  );
}

export default Navbar;