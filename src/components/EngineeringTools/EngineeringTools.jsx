import { motion } from "framer-motion";
import {
  Calculator,
  Zap,
  CircuitBoard,
  Binary,
  Timer,
  Gauge,
} from "lucide-react";

const tools = [
  {
    icon: <Zap size={42} />,
    title: "Ohm's Law Calculator",
    description: "Calculate Voltage, Current and Resistance instantly.",
  },
  {
    icon: <CircuitBoard size={42} />,
    title: "Voltage Divider",
    description: "Find output voltage using resistor values.",
  },
  {
    icon: <Timer size={42} />,
    title: "RC Time Constant",
    description: "Calculate capacitor charging and discharging time.",
  },
  {
    icon: <Calculator size={42} />,
    title: "Power Calculator",
    description: "Calculate Power, Voltage, Current and Resistance.",
  },
  {
    icon: <Binary size={42} />,
    title: "Binary Converter",
    description: "Convert Binary, Decimal, Hexadecimal and Octal.",
  },
  {
    icon: <Gauge size={42} />,
    title: "Resistor Color Code",
    description: "Identify resistor values using color bands.",
  },
];

function EngineeringTools() {
  return (
    <section className="w-full py-32">
      <div className="max-w-screen-2xl mx-auto px-8 lg:px-16 xl:px-24">

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <h2 className="text-5xl lg:text-6xl font-bold">
            Engineering
            <span className="text-cyan-400"> Tools</span>
          </h2>

          <p className="text-gray-400 text-xl mt-6 max-w-3xl mx-auto">
            Essential calculators and engineering utilities for Electronics
            students and professionals.
          </p>
        </motion.div>

        {/* Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

          {tools.map((tool, index) => (
            <motion.div
              key={index}
              whileHover={{
                y: -10,
                scale: 1.03,
              }}
              transition={{ duration: 0.3 }}
              className="bg-slate-900 border border-slate-700 rounded-3xl p-8 hover:border-cyan-400 transition-all"
            >
              <div className="text-cyan-400 mb-6">
                {tool.icon}
              </div>

              <h3 className="text-2xl font-bold mb-5">
                {tool.title}
              </h3>

              <p className="text-gray-400 leading-7">
                {tool.description}
              </p>

              <button className="mt-8 w-full bg-cyan-500 hover:bg-cyan-400 py-3 rounded-xl font-semibold transition duration-300">
                Open Tool
              </button>

            </motion.div>
          ))}

        </div>

      </div>
    </section>
  );
}

export default EngineeringTools;