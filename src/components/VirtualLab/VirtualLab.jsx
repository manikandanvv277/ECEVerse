import { motion } from "framer-motion";
import {
  Cpu,
  Waves,
  CircuitBoard,
  Microchip,
  ArrowRight,
} from "lucide-react";

const labs = [
  {
    icon: <CircuitBoard size={50} />,
    title: "Circuit Simulator",
    description:
      "Build, simulate and analyze analog & digital electronic circuits online.",
    button: "Launch Lab",
  },
  {
    icon: <Waves size={50} />,
    title: "Virtual Oscilloscope",
    description:
      "Visualize signals, waveforms and measurements in real-time.",
    button: "Open Scope",
  },
  {
    icon: <Cpu size={50} />,
    title: "Logic Gate Simulator",
    description:
      "Experiment with Boolean logic, flip-flops and digital circuits.",
    button: "Start Simulation",
  },
  {
    icon: <Microchip size={50} />,
    title: "Arduino Simulator",
    description:
      "Write Arduino programs and test hardware virtually before deployment.",
    button: "Open Arduino",
  },
];

function VirtualLab() {
  return (
    <section className="w-full py-36">
      <div className="max-w-screen-2xl mx-auto px-8 lg:px-16 xl:px-24">

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-24"
        >
          <h2 className="text-5xl lg:text-6xl font-bold leading-tight">
            Experience
            <span className="text-cyan-400"> Virtual Electronics Lab</span>
          </h2>

          <p className="text-gray-400 text-xl mt-8 max-w-3xl mx-auto leading-9">
            Build, simulate and test electronic circuits directly in your
            browser with powerful virtual laboratory tools.
          </p>
        </motion.div>

        {/* Cards */}
        <div className="grid md:grid-cols-2 gap-10">

          {labs.map((lab, index) => (
            <motion.div
              key={index}
              whileHover={{
                y: -10,
                scale: 1.02,
              }}
              transition={{ duration: 0.3 }}
              className="bg-slate-900 border border-slate-700 rounded-3xl p-10 hover:border-cyan-400 transition-all duration-300"
            >
              <div className="text-cyan-400 mb-8">
                {lab.icon}
              </div>

              <h3 className="text-3xl font-bold mb-5">
                {lab.title}
              </h3>

              <p className="text-gray-400 text-lg leading-8 mb-10">
                {lab.description}
              </p>

              <button className="bg-cyan-500 hover:bg-cyan-400 px-7 py-4 rounded-xl font-semibold flex items-center gap-3 transition-all duration-300 hover:scale-105">
                {lab.button}
                <ArrowRight size={20} />
              </button>

            </motion.div>
          ))}

        </div>

      </div>
    </section>
  );
}

export default VirtualLab;