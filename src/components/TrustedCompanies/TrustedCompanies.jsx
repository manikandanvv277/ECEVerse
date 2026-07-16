import { motion } from "framer-motion";

const companies = [
  "Intel",
  "Texas Instruments",
  "NXP",
  "STMicroelectronics",
  "Qualcomm",
  "NVIDIA",
];

function TrustedCompanies() {
  return (
    <section className="py-32">
      <div className="w-full max-w-screen-2xl mx-auto px-8 lg:px-16 xl:px-24">

        {/* Heading */}
        <motion.h2
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          className="text-center text-4xl font-bold mb-20"
        >
          Learn Technologies Used By
        </motion.h2>

        {/* Company Cards */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8">

          {companies.map((company) => (
            <motion.div
              key={company}
              whileHover={{
                scale: 1.08,
                y: -8,
              }}
              transition={{ duration: 0.3 }}
              className="bg-slate-900 border border-slate-700 rounded-2xl p-8 text-center hover:border-cyan-400 transition-all duration-300"
            >
              <h3 className="font-semibold text-lg">
                {company}
              </h3>
            </motion.div>
          ))}

        </div>

        {/* Space before Features Section */}
        <div className="h-32"></div>

      </div>
    </section>
  );
}

export default TrustedCompanies;