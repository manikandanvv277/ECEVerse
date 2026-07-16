import { motion } from "framer-motion";
import {
  Cpu,
  Microchip,
  Wifi,
  CircuitBoard,
  Bot,
  Radio,
} from "lucide-react";

const roadmaps = [
  {
    icon: <Cpu size={50} />,
    title: "Embedded Systems",
    lessons: "120 Lessons",
    level: "Beginner to Advanced",
    color: "text-cyan-400",
  },
  {
    icon: <Microchip size={50} />,
    title: "VLSI Design",
    lessons: "95 Lessons",
    level: "Intermediate",
    color: "text-purple-400",
  },
  {
    icon: <Wifi size={50} />,
    title: "Internet of Things",
    lessons: "80 Lessons",
    level: "Beginner",
    color: "text-green-400",
  },
  {
    icon: <CircuitBoard size={50} />,
    title: "PCB Design",
    lessons: "75 Lessons",
    level: "Intermediate",
    color: "text-orange-400",
  },
  {
    icon: <Bot size={50} />,
    title: "AI for Electronics",
    lessons: "60 Lessons",
    level: "Advanced",
    color: "text-pink-400",
  },
  {
    icon: <Radio size={50} />,
    title: "Communication Systems",
    lessons: "110 Lessons",
    level: "Intermediate",
    color: "text-blue-400",
  },
];

function Roadmaps() {
  return (
    <section className="w-full py-32">
      <div className="max-w-screen-2xl mx-auto px-8 lg:px-16 xl:px-24">

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <h2 className="text-5xl lg:text-6xl font-bold">
            Learning
            <span className="text-cyan-400"> Roadmaps</span>
          </h2>

         
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {roadmaps.map((roadmap, index) => (
            <motion.div
              key={index}
              whileHover={{ y: -10, scale: 1.03 }}
              transition={{ duration: 0.3 }}
              className="bg-slate-900 border border-slate-700 rounded-3xl p-8 hover:border-cyan-400 transition-all duration-300"
            >
              <div className={`${roadmap.color} mb-6`}>
                {roadmap.icon}
              </div>

              <h3 className="text-2xl font-bold mb-4">
                {roadmap.title}
              </h3>

              <p className="text-gray-400 mb-2">
                📚 {roadmap.lessons}
              </p>

              <p className="text-gray-400">
                🎯 {roadmap.level}
              </p>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}

export default Roadmaps;