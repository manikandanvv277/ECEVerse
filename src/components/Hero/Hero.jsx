import { motion } from "framer-motion";
import { FaArrowRight, FaPlayCircle } from "react-icons/fa";
import heroImage from "../../assets/hero.png";

function Hero() {
  return (
    <section className="w-full min-h-screen flex items-center bg-transparent text-white pt-32 pb-28">
      <div className="w-full max-w-screen-2xl mx-auto px-8 lg:px-16 xl:px-24">

        <div className="grid lg:grid-cols-2 gap-28 items-center">

          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -80 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="bg-cyan-500/20 text-cyan-400 px-5 py-2 rounded-full text-sm font-semibold">
              🚀 AI Powered Learning Platform
            </span>

            <h1 className="text-6xl lg:text-7xl font-bold leading-tight mt-8">
              Master
              <span className="text-cyan-400"> Electronics </span>
              <br />
              Build Projects.
              <br />
              Crack Placements.
            </h1>

            <p className="text-gray-400 text-xl leading-9 mt-8 max-w-xl">
              Learn Electronics, Embedded Systems, IoT, PCB Design,
              Virtual Labs and AI-powered interview preparation —
              all in one modern platform.
            </p>

            <div className="flex gap-6 mt-12">

              <button className="bg-cyan-500 hover:bg-cyan-400 px-8 py-4 rounded-xl font-semibold flex items-center gap-3 transition-all duration-300 hover:scale-105">
                Start Learning
                <FaArrowRight size={18} />
              </button>

              <button className="border border-slate-600 hover:border-cyan-400 px-8 py-4 rounded-xl flex items-center gap-3 transition-all duration-300 hover:bg-slate-800">
                <FaPlayCircle size={20} />
                Watch Demo
              </button>

            </div>
          </motion.div>

          {/* Right Image */}
          <motion.div
            className="flex justify-center lg:justify-end"
            animate={{
              y: [0, -12, 0],
            }}
            transition={{
              duration: 4,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          >
            <img
              src={heroImage}
              alt="ECEVerse Hero"
              className="w-full max-w-2xl object-contain select-none"
              draggable="false"
            />
          </motion.div>

        </div>

      </div>
    </section>
  );
}

export default Hero;