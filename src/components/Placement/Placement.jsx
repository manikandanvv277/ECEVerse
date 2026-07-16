import { motion } from "framer-motion";
import { Building2 } from "lucide-react";

const companies = [
  "Intel",
  "Texas Instruments",
  "NXP",
  "Qualcomm",
  "STMicroelectronics",
  "NVIDIA",
  "Bosch",
  "Tata Elxsi",
];

function Placement() {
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
            Placement
            <span className="text-cyan-400"> Preparation</span>
          </h2>

          <p className="text-gray-400 text-xl mt-6 max-w-3xl mx-auto">
            Prepare company-wise with aptitude, technical interviews,
            HR questions and previous interview experiences.
          </p>
        </motion.div>

        {/* Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">

          {companies.map((company, index) => (
            <motion.div
              key={index}
              whileHover={{
                y: -10,
                scale: 1.03,
              }}
              transition={{ duration: 0.3 }}
              className="bg-slate-900 border border-slate-700 rounded-3xl p-8 hover:border-cyan-400"
            >
              <Building2
                className="text-cyan-400 mb-6"
                size={42}
              />

              <h3 className="text-2xl font-bold mb-6">
                {company}
              </h3>

              <ul className="space-y-3 text-gray-400">

                <li>📝 Written Test</li>

                <li>💻 Technical Interview</li>

                <li>👨‍💼 HR Interview</li>

                <li>📄 Previous Questions</li>

              </ul>

              <button className="mt-8 w-full bg-cyan-500 hover:bg-cyan-400 py-3 rounded-xl font-semibold transition">
                Start Preparation
              </button>

            </motion.div>
          ))}

        </div>

      </div>
    </section>
  );
}

export default Placement;