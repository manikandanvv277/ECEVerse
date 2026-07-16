import { FaArrowRight, FaPlayCircle } from "react-icons/fa";

function Hero() {
  return (
    <section className="min-h-screen flex items-center bg-transparent text-white px-8 pt-24">
      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center">

        {/* Left Content */}
        <div>
          <span className="bg-cyan-500/20 text-cyan-400 px-4 py-2 rounded-full text-sm font-medium">
            🚀 AI Powered Learning Platform
          </span>

          <h1 className="text-6xl font-bold mt-8 leading-tight">
            Master
            <span className="text-cyan-400"> Electronics </span>
            <br />
            Build Projects.
            <br />
            Crack Placements.
          </h1>

          <p className="text-gray-400 mt-8 text-lg leading-8">
            Learn Electronics, Embedded Systems, IoT, PCB Design,
            Virtual Labs and AI-powered interview preparation —
            all in one modern platform.
          </p>

          <div className="flex gap-5 mt-10">
            <button className="bg-cyan-500 hover:bg-cyan-400 transition px-7 py-4 rounded-xl font-semibold flex items-center gap-3">
              Start Learning
              <FaArrowRight />
            </button>

            <button className="border border-gray-600 hover:border-cyan-400 transition px-7 py-4 rounded-xl flex items-center gap-3">
              <FaPlayCircle />
              Watch Demo
            </button>
          </div>
        </div>

        {/* Right Content */}
        <div className="flex justify-center">
          <div className="w-[420px] h-[420px] rounded-3xl bg-gradient-to-br from-cyan-500 to-blue-700 flex items-center justify-center shadow-2xl">

            <div className="text-center">
              <h2 className="text-5xl font-bold">ECEVerse</h2>

              <p className="mt-5 text-xl">
                AI Powered Virtual Electronics Lab
              </p>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}

export default Hero;