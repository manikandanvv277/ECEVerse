import { motion } from "framer-motion";
import {
  Cpu,
  Binary,
  Radio,
  Wifi,
  CircuitBoard,
  Microchip,
  Gauge,
  Activity,
  Satellite,
  Bot,
  Wrench,
  BookOpen,
} from "lucide-react";

const courses = [
  {
    icon: <Cpu size={42} />,
    title: "Analog Electronics",
    lessons: 48,
    duration: "8 Weeks",
    level: "Beginner",
    rating: "4.8",
  },
  {
    icon: <Binary size={42} />,
    title: "Digital Electronics",
    lessons: 55,
    duration: "9 Weeks",
    level: "Beginner",
    rating: "4.9",
  },
  {
    icon: <Microchip size={42} />,
    title: "Electronic Devices",
    lessons: 42,
    duration: "7 Weeks",
    level: "Beginner",
    rating: "4.7",
  },
  {
    icon: <Activity size={42} />,
    title: "Signals & Systems",
    lessons: 50,
    duration: "10 Weeks",
    level: "Intermediate",
    rating: "4.9",
  },
  {
    icon: <Gauge size={42} />,
    title: "Control Systems",
    lessons: 44,
    duration: "8 Weeks",
    level: "Intermediate",
    rating: "4.8",
  },
  {
    icon: <Radio size={42} />,
    title: "Communication Systems",
    lessons: 60,
    duration: "12 Weeks",
    level: "Intermediate",
    rating: "4.9",
  },
  {
    icon: <CircuitBoard size={42} />,
    title: "Embedded Systems",
    lessons: 70,
    duration: "12 Weeks",
    level: "Advanced",
    rating: "5.0",
  },
  {
    icon: <Wifi size={42} />,
    title: "Internet of Things",
    lessons: 52,
    duration: "8 Weeks",
    level: "Intermediate",
    rating: "4.8",
  },
  {
    icon: <Satellite size={42} />,
    title: "PCB Design",
    lessons: 38,
    duration: "6 Weeks",
    level: "Intermediate",
    rating: "4.7",
  },
  {
    icon: <Bot size={42} />,
    title: "AI for Electronics",
    lessons: 40,
    duration: "7 Weeks",
    level: "Advanced",
    rating: "4.9",
  },
  {
    icon: <Wrench size={42} />,
    title: "VLSI Design",
    lessons: 58,
    duration: "10 Weeks",
    level: "Advanced",
    rating: "4.9",
  },
  {
    icon: <BookOpen size={42} />,
    title: "Microprocessors",
    lessons: 46,
    duration: "8 Weeks",
    level: "Intermediate",
    rating: "4.8",
  },
];

function Courses() {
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
            Explore Our
            <span className="text-cyan-400"> Courses</span>
          </h2>

          <p className="text-gray-400 text-xl mt-6 max-w-3xl mx-auto">
            Structured learning paths designed to help Electronics and
            Communication Engineering students master core concepts.
          </p>
        </motion.div>

        {/* Course Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">

          {courses.map((course, index) => (
            <motion.div
              key={index}
              whileHover={{
                y: -10,
                scale: 1.03,
              }}
              transition={{ duration: 0.3 }}
              className="bg-slate-900 border border-slate-700 rounded-3xl p-8 hover:border-cyan-400 transition-all duration-300"
            >
              <div className="text-cyan-400 mb-6">
                {course.icon}
              </div>

              <h3 className="text-2xl font-bold mb-5">
                {course.title}
              </h3>

              <div className="space-y-2 text-gray-400">

                <p>📚 {course.lessons} Lessons</p>

                <p>⏱ {course.duration}</p>

                <p>🎯 {course.level}</p>

                <p>⭐ {course.rating}</p>

              </div>

              <button className="mt-8 w-full bg-cyan-500 hover:bg-cyan-400 transition duration-300 py-3 rounded-xl font-semibold">
                Start Learning
              </button>

            </motion.div>
          ))}

        </div>

      </div>
    </section>
  );
}

export default Courses;