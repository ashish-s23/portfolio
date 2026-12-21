import { motion } from "framer-motion";
import {
  FaHtml5,
  FaCss3Alt,
  FaReact,
  FaNodeJs,
  FaGitAlt,
  FaDatabase,
} from "react-icons/fa";

import {
  SiJavascript,
  SiTailwindcss,
  SiMongodb,
  SiExpress,
  SiFirebase,
  SiCplusplus,
  SiGithub,
} from "react-icons/si";

const skills = [
  ...["Python", "REST APIs", "Recharts", "Netlify", "Netlify Functions", "Netlify Blobs", "VS Code", "DSA", "OOP", "DBMS", "Operating Systems"].map(name => ({ icon: <FaDatabase />, name })),
  { icon: <SiCplusplus />, name: "C++" },
  { icon: <FaHtml5 />, name: "HTML5" },
  { icon: <FaCss3Alt />, name: "CSS3" },
  { icon: <SiJavascript />, name: "JavaScript" },
  { icon: <FaReact />, name: "React.js" },
  { icon: <SiTailwindcss />, name: "Tailwind CSS" },
  { icon: <FaNodeJs />, name: "Node.js" },
  { icon: <SiExpress />, name: "Express.js" },
  { icon: <SiMongodb />, name: "MongoDB" },
  { icon: <SiFirebase />, name: "Firebase" },
  { icon: <FaDatabase />, name: "Firestore" },
  { icon: <FaGitAlt />, name: "Git" },
  { icon: <SiGithub />, name: "GitHub" },
];

const Skills = () => {
  return (
    <section
      id="skills"
      className="py-24 bg-slate-950 text-white"
    >
      <div className="max-w-7xl mx-auto px-6">
        <motion.h2
          initial={{ opacity: 0, y: -40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center text-5xl font-bold text-cyan-400 mb-14"
        >
          My Skills
        </motion.h2>

        <div className="grid lg:grid-cols-4 md:grid-cols-3 sm:grid-cols-2 grid-cols-2 gap-8">
          {skills.map((skill, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
              viewport={{ once: true }}
              whileHover={{
                scale: 1.08,
                rotate: 2,
              }}
              className="bg-slate-800 rounded-2xl p-8 flex flex-col items-center gap-4 border border-slate-700 hover:border-cyan-400 hover:bg-slate-700 duration-300 shadow-lg"
            >
              <div className="text-5xl text-cyan-400">
                {skill.icon}
              </div>

              <h3 className="text-lg font-semibold">
                {skill.name}
              </h3>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;