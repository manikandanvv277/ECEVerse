import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

const projects = [
  {
    title: "Smart Irrigation System",
    description: "IoT based smart irrigation using ESP32 and sensors.",
  },
  {
    title: "Obstacle Avoiding Robot",
    description: "Arduino robot with ultrasonic obstacle detection.",
  },
  {
    title: "Home Automation",
    description: "Control home appliances using ESP32 over Wi-Fi.",
  },
  {
    title: "CanSat Project",
    description: "Mini satellite project for telemetry and sensing.",
  },
  {
    title: "PCB Design",
    description: "Design professional PCBs using Altium Designer.",
  },
  {
    title: "IoT Weather Station",
    description: "Monitor temperature and humidity using ESP32.",
  },
];

function Projects() {
  return (
    <section className="w-full py-32">
      <div className="max-w-screen-2xl mx-auto px-8 lg:px-16 xl:px-24">

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <h2 className="text-5xl font-bold">
            Electronics
            <span className="text-cyan-400"> Projects</span>
          </h2>

          <p className="text-gray-400 text-xl mt-6">
            Explore real-world ECE projects built with Arduino, ESP32, IoT and Embedded Systems.
          </p>
        </motion.div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">

          {projects.map((project, index) => (
            <motion.div
              key={index}
              whileHover={{ y: -8 }}
              className="bg-slate-900 border border-slate-700 rounded-3xl p-8 hover:border-cyan-400 transition"
            >
              <div className="h-44 bg-slate-800 rounded-2xl flex items-center justify-center mb-6">
                <span className="text-5xl">📁</span>
              </div>

              <h3 className="text-2xl font-bold mb-4">
                {project.title}
              </h3>

              <p className="text-gray-400 leading-7 mb-8">
                {project.description}
              </p>

              <button className="bg-cyan-500 hover:bg-cyan-400 px-6 py-3 rounded-xl flex items-center gap-2 font-semibold transition">
                View Project
                <ArrowRight size={18} />
              </button>

            </motion.div>
          ))}

        </div>

      </div>
    </section>
  );
}

export default Projects;