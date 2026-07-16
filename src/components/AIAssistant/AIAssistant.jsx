import { motion } from "framer-motion";
import {
  Bot,
  Code2,
  Bug,
  GraduationCap,
  ArrowRight,
} from "lucide-react";

const aiFeatures = [
  {
    icon: <Bot size={50} />,
    title: "AI Chat Assistant",
    description:
      "Ask questions about Analog Electronics, Digital Electronics, Embedded Systems, IoT, VLSI and Communication Systems instantly.",
    button: "Start Chat",
  },
  {
    icon: <Code2 size={50} />,
    title: "Code Generator",
    description:
      "Generate Arduino, ESP32, Embedded C and Python programs with AI assistance.",
    button: "Generate Code",
  },
  {
    icon: <Bug size={50} />,
    title: "Circuit Debugger",
    description:
      "Upload your circuit and let AI identify mistakes, suggest fixes and improve your design.",
    button: "Debug Circuit",
  },
  {
    icon: <GraduationCap size={50} />,
    title: "Interview Coach",
    description:
      "Practice semiconductor company interviews with AI-generated technical and HR questions.",
    button: "Start Interview",
  },
];

function AIAssistant() {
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
          <h2 className="text-5xl lg:text-6xl font-bold">
            AI
            <span className="text-cyan-400"> Electronics Assistant</span>
          </h2>

          <p className="text-gray-400 text-xl mt-8 max-w-3xl mx-auto leading-9">
            Learn faster with an intelligent AI assistant that explains
            concepts, generates code, debugs circuits and helps you prepare
            for placements.
          </p>
        </motion.div>

        {/* Feature Cards */}
        <div className="grid md:grid-cols-2 gap-10">

          {aiFeatures.map((feature, index) => (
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
                {feature.icon}
              </div>

              <h3 className="text-3xl font-bold mb-5">
                {feature.title}
              </h3>

              <p className="text-gray-400 text-lg leading-8 mb-10">
                {feature.description}
              </p>

              <button className="bg-cyan-500 hover:bg-cyan-400 px-7 py-4 rounded-xl font-semibold flex items-center gap-3 transition-all duration-300 hover:scale-105">
                {feature.button}
                <ArrowRight size={20} />
              </button>

            </motion.div>
          ))}

        </div>

      </div>
    </section>
  );
}

export default AIAssistant;