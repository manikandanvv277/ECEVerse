import { motion } from "framer-motion";
import {
  Bot,
  Cpu,
  GraduationCap,
  Briefcase,
  Calculator,
  FolderKanban,
} from "lucide-react";

const features = [
  {
    icon: <Bot size={54} />,
    title: "AI Assistant",
    description:
      "Ask electronics questions, debug circuits, generate code and prepare for interviews using AI.",
  },
  {
    icon: <Cpu size={54} />,
    title: "Virtual Lab",
    description:
      "Simulate circuits, perform experiments and understand concepts visually.",
  },
  {
    icon: <GraduationCap size={54} />,
    title: "Learning Modules",
    description:
      "Structured courses covering Analog, Digital, Embedded Systems, IoT and VLSI.",
  },
  {
    icon: <Briefcase size={54} />,
    title: "Placement Prep",
    description:
      "Technical questions, aptitude, HR interviews and company-wise preparation.",
  },
  {
    icon: <Calculator size={54} />,
    title: "Engineering Tools",
    description:
      "Ohm's Law, RC Circuits, Voltage Divider, Filters and many engineering calculators.",
  },
  {
    icon: <FolderKanban size={54} />,
    title: "Project Hub",
    description:
      "Mini projects, major projects, GitHub repositories and complete documentation.",
  },
];

function Features() {
  return (
    <section className="w-full py-32">
      <div className="w-full max-w-screen-2xl mx-auto px-8 lg:px-16 xl:px-24">

        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-24"
        >
          <h2 className="text-5xl lg:text-6xl font-bold leading-tight">
            Everything You Need
            <br />
            <span className="text-cyan-400">
              to Become an Electronics Engineer
            </span>
          </h2>
        </motion.div>

        {/* Feature Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">

          {features.map((feature, index) => (
            <motion.div
              key={index}
              whileHover={{
                y: -10,
                scale: 1.03,
              }}
              transition={{ duration: 0.3 }}
              className="bg-slate-900 border border-slate-700 rounded-3xl p-10 hover:border-cyan-400 transition-all duration-300 flex flex-col"
            >
              <div className="text-cyan-400 mb-8">
                {feature.icon}
              </div>

              <h3 className="text-2xl font-bold mb-5">
                {feature.title}
              </h3>

              <p className="text-gray-400 text-lg leading-8 flex-grow">
                {feature.description}
              </p>
            </motion.div>
          ))}

        </div>

      </div>
    </section>
  );
}

export default Features;