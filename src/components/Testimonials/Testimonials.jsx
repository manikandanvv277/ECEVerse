import { motion } from "framer-motion";
import { Star } from "lucide-react";

const testimonials = [
  {
    name: "Rahul Kumar",
    college: "PSG College of Technology",
    review:
      "ECEVerse completely changed the way I prepared for placements. The learning roadmap and interview questions were incredibly helpful.",
  },
  {
    name: "Priya Sharma",
    college: "Anna University",
    review:
      "The virtual labs and engineering tools helped me understand difficult concepts much faster than traditional learning.",
  },
  {
    name: "Arun Prakash",
    college: "IIT Madras",
    review:
      "One platform for projects, AI assistant, interview preparation and courses. Highly recommended for every ECE student.",
  },
];

function Testimonials() {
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
            Student
            <span className="text-cyan-400"> Testimonials</span>
          </h2>

          <p className="text-gray-400 text-xl mt-6 max-w-3xl mx-auto">
            Hear what students say about learning with ECEVerse.
          </p>
        </motion.div>

        {/* Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

          {testimonials.map((student, index) => (
            <motion.div
              key={index}
              whileHover={{
                y: -10,
                scale: 1.03,
              }}
              transition={{ duration: 0.3 }}
              className="bg-slate-900 border border-slate-700 rounded-3xl p-8 hover:border-cyan-400 transition-all duration-300"
            >

              {/* Stars */}
              <div className="flex gap-1 text-yellow-400 mb-6">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} fill="currentColor" size={20} />
                ))}
              </div>

              <p className="text-gray-400 leading-8 mb-8">
                "{student.review}"
              </p>

              <h3 className="text-xl font-bold">
                {student.name}
              </h3>

              <p className="text-cyan-400 mt-2">
                {student.college}
              </p>

            </motion.div>
          ))}

        </div>

      </div>
    </section>
  );
}

export default Testimonials;