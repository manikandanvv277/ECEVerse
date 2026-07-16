import { motion } from "framer-motion";
import {
  Cpu,
  Binary,
  CircuitBoard,
  Radio,
  Wifi,
  Brain,
} from "lucide-react";

const subjects = [
  {
    icon: <Cpu size={42} />,
    title: "Analog Electronics",
    questions: "250+ Questions",
    level: "Core",
  },
  {
    icon: <Binary size={42} />,
    title: "Digital Electronics",
    questions: "300+ Questions",
    level: "Core",
  },
  {
    icon: <CircuitBoard size={42} />,
    title: "Embedded Systems",
    questions: "220+ Questions",
    level: "Advanced",
  },
  {
    icon: <Radio size={42} />,
    title: "Communication Systems",
    questions: "180+ Questions",
    level: "Intermediate",
  },
  {
    icon: <Wifi size={42} />,
    title: "IoT",
    questions: "120+ Questions",
    level: "Intermediate",
  },
  {
    icon: <Brain size={42} />,
    title: "HR & Aptitude",
    questions: "500+ Questions",
    level: "Placement",
  },
];

function InterviewPrep() {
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
            Interview
            <span className="text-cyan-400"> Preparation</span>
          </h2>

          <p className="text-gray-400 text-xl mt-6 max-w-3xl mx-auto">
            Master technical interviews with subject-wise questions,
            aptitude practice, HR preparation and company-focused content.
          </p>
        </motion.div>

        {/* Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

          {subjects.map((subject, index) => (
            <motion.div
              key={index}
              whileHover={{ y: -10, scale: 1.03 }}
              transition={{ duration: 0.3 }}
              className="bg-slate-900 border border-slate-700 rounded-3xl p-8 hover:border-cyan-400 transition-all duration-300"
            >
              <div className="text-cyan-400 mb-6">
                {subject.icon}
              </div>

              <h3 className="text-2xl font-bold mb-5">
                {subject.title}
              </h3>

              <p className="text-gray-400 mb-2">
                📚 {subject.questions}
              </p>

              <p className="text-gray-400 mb-8">
                🎯 {subject.level}
              </p>

              <button className="w-full bg-cyan-500 hover:bg-cyan-400 py-3 rounded-xl font-semibold transition duration-300">
                Practice Now
              </button>

            </motion.div>
          ))}

        </div>

      </div>
    </section>
  );
}

export default InterviewPrep;