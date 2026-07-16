import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";

const faqs = [
  {
    question: "Is ECEVerse free to use?",
    answer:
      "Yes. Most learning resources, projects and engineering tools are freely accessible.",
  },
  {
    question: "Can beginners learn from ECEVerse?",
    answer:
      "Absolutely. Courses start from the basics and gradually progress to advanced topics.",
  },
  {
    question: "Does ECEVerse provide placement preparation?",
    answer:
      "Yes. Company-wise interview preparation, aptitude questions and technical interview resources are available.",
  },
  {
    question: "Will there be Virtual Labs?",
    answer:
      "Yes. Interactive simulations and practical experiments will be available for Electronics students.",
  },
  {
    question: "Can I track my learning progress?",
    answer:
      "Yes. After login, every completed lesson and course progress will be stored in your dashboard.",
  },
];

function FAQ() {
  return (
    <section className="w-full py-32">
      <div className="max-w-5xl mx-auto px-8">

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <h2 className="text-5xl lg:text-6xl font-bold">
            Frequently Asked
            <span className="text-cyan-400"> Questions</span>
          </h2>

          <p className="text-gray-400 text-xl mt-6">
            Everything you need to know about ECEVerse.
          </p>
        </motion.div>

        <div className="space-y-6">

          {faqs.map((faq, index) => (
            <motion.div
              key={index}
              whileHover={{ scale: 1.01 }}
              className="bg-slate-900 border border-slate-700 rounded-2xl p-6"
            >
              <div className="flex justify-between items-center">

                <h3 className="text-xl font-semibold">
                  {faq.question}
                </h3>

                <ChevronDown />

              </div>

              <p className="text-gray-400 mt-4 leading-7">
                {faq.answer}
              </p>

            </motion.div>
          ))}

        </div>

      </div>
    </section>
  );
}

export default FAQ;