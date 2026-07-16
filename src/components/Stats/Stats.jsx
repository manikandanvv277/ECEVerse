import { motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";

function Counter({ end, suffix = "" }) {
  const [count, setCount] = useState(0);
  const [started, setStarted] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setStarted(true);
          observer.disconnect();
        }
      },
      { threshold: 0.3 }
    );

    if (ref.current) observer.observe(ref.current);

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!started) return;

    let start = 0;
    const duration = 2000;
    const increment = end / (duration / 16);

    const timer = setInterval(() => {
      start += increment;

      if (start >= end) {
        setCount(end);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, 16);

    return () => clearInterval(timer);
  }, [started, end]);

  return (
    <span ref={ref}>
      {count.toLocaleString()}
      {suffix}
    </span>
  );
}

const stats = [
  {
    end: 10000,
    suffix: "+",
    title: "Students",
  },
  {
    end: 500,
    suffix: "+",
    title: "Projects",
  },
  {
    end: 250,
    suffix: "+",
    title: "Learning Modules",
  },
  {
    end: 100,
    suffix: "+",
    title: "Placement Companies",
  },
];

function Stats() {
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
            Trusted by
            <span className="text-cyan-400"> Future Engineers</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">

          {stats.map((item, index) => (
            <motion.div
              key={index}
              whileHover={{
                y: -8,
                scale: 1.03,
              }}
              transition={{ duration: 0.3 }}
              className="bg-slate-900 border border-slate-700 rounded-3xl p-10 text-center hover:border-cyan-400 transition-all duration-300"
            >
              <h3 className="text-5xl font-bold text-cyan-400">
                <Counter end={item.end} suffix={item.suffix} />
              </h3>

              <p className="text-gray-400 mt-5 text-lg">
                {item.title}
              </p>
            </motion.div>
          ))}

        </div>

      </div>
    </section>
  );
}

export default Stats;