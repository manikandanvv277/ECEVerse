import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

function CTA() {
  return (
    <section className="w-full py-32">
      <div className="max-w-6xl mx-auto px-8">

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="bg-gradient-to-r from-cyan-500 to-blue-600 rounded-[40px] p-16 text-center shadow-2xl"
        >
          <h2 className="text-5xl lg:text-6xl font-bold text-white">
            Ready to Build Your
            <br />
            Electronics Career?
          </h2>

         

          <button className="mt-12 bg-white text-cyan-600 hover:bg-slate-100 px-10 py-4 rounded-2xl font-bold text-lg inline-flex items-center gap-3 transition duration-300 hover:scale-105">
            Start Learning Today
            <ArrowRight size={22} />
          </button>
        </motion.div>

      </div>
    </section>
  );
}

export default CTA;