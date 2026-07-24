import { GraduationCap } from "lucide-react";
import { motion } from "framer-motion";

const education = [
  {
    degree: "B.Tech in Computer Science & Engineering",
    institute: "ABES Engineering College, Ghaziabad",
    year: "2023 - 2027",
    score: "CGPA: 7.4",
  },
  {
    degree: "Senior Secondary (CBSE)",
    institute: "Dr. Savita Memorial Global Academy",
    year: "2022",
    score: "Class XII",
  },
  {
    degree: "Secondary (CBSE)",
    institute: "Dr. Savita Memorial Global Academy",
    year: "2020",
    score: "Class X",
  },
];

const Education = () => {
  return (
    <section
      id="education"
      className="bg-slate-950 py-24 text-white"
    >
      <div className="max-w-6xl mx-auto px-6">

        <motion.h2
          initial={{ opacity: 0, y: -40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-5xl font-bold text-center text-cyan-400 mb-16"
        >
          Education
        </motion.h2>

        <div className="space-y-8">

          {education.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: index * 0.2 }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.02 }}
              className="bg-slate-800 rounded-2xl p-8 border border-slate-700 hover:border-cyan-400 shadow-lg duration-300"
            >
              <div className="flex gap-6 items-start">

                <div className="bg-cyan-500 p-4 rounded-full">
                  <GraduationCap className="text-black" size={32} />
                </div>

                <div className="flex-1">

                  <h3 className="text-2xl font-semibold">
                    {item.degree}
                  </h3>

                  <p className="text-gray-400 mt-2">
                    {item.institute}
                  </p>

                  <div className="flex flex-wrap gap-4 mt-4">

                    <span className="bg-cyan-500 text-black px-4 py-1 rounded-full font-medium">
                      {item.year}
                    </span>

                    <span className="border border-cyan-400 px-4 py-1 rounded-full">
                      {item.score}
                    </span>

                  </div>

                </div>

              </div>
            </motion.div>
          ))}

        </div>

      </div>
    </section>
  );
};

export default Education;