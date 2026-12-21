import { motion } from "framer-motion";
import { FaGithub, FaExternalLinkAlt } from "react-icons/fa";

const projects = [
  {
    title: "Learnova – AI Learning Management System",
    description: "Full-stack learning platform with an AI tutor, instructor course publishing, student enrollment and progress tracking. Includes 9 courses, 108 lesson checkpoints and 216 practice questions with server-side grading.",
    tech: ["React", "Node.js", "Express"],
    github: "https://github.com/ashish-s23/ai-learning-management-system",
    demo: "https://learnova-ai-lms.netlify.app/#notes",
  },
  {
    title: "Finance Tracker",
    description: "Personal finance dashboard with Firebase Authentication, user-scoped Firestore records, real-time transaction management and interactive spending analytics.",
    tech: ["React", "Firebase", "Firestore", "Tailwind CSS", "Recharts"],
    demo: "https://ashish23-finance-tracker.netlify.app/",
  },
];

const Projects = () => {
  return (
    <section id="projects" className="bg-slate-900 py-24 text-white">
      <div className="max-w-7xl mx-auto px-6">

        <p className="section-kicker">Selected work / 01–02</p><h2 className="section-heading mb-10">Featured Projects</h2>

        <div className="grid md:grid-cols-2 gap-8">

          {projects.map((project, index) => (
            <motion.div
              key={index}
              whileHover={{ y: -10 }}
              className="portfolio-panel p-6 sm:p-8 flex flex-col"
            >
              <div className="rounded-xl bg-slate-950 border border-slate-700 p-5 mb-6"><p className="text-xs tracking-widest text-cyan-300 mb-4">{index === 0 ? "EDTECH / FULL STACK" : "FINTECH / FULL STACK"}</p><div className="grid grid-cols-3 gap-2">{(index === 0 ? [["9","Courses"],["108","Checkpoints"],["216","Questions"]] : [["↗","Income"],["↘","Expenses"],["≋","Analytics"]]).map(([value,label])=><div key={label} className="rounded-lg bg-slate-800 p-3"><p className="text-xl font-bold text-cyan-300">{value}</p><p className="text-xs text-slate-400 mt-1">{label}</p></div>)}</div></div><h3 className="text-2xl font-bold mb-4">
                {project.title}
              </h3>

              <p className="text-gray-400 leading-7">
                {project.description}
              </p>

              <div className="flex flex-wrap gap-2 mt-6">
                {project.tech.map((tech) => (
                  <span
                    key={tech}
                    className="border border-slate-600 text-slate-200 px-3 py-1 rounded-lg text-sm"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div className="flex flex-wrap gap-4 mt-auto pt-8">
                {project.github && <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 bg-cyan-500 text-black px-4 py-2 rounded-lg hover:bg-cyan-400"
                >
                  <FaGithub />
                  GitHub
                </a>}

                {project.demo && <a
                  href={project.demo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 border border-cyan-400 px-4 py-2 rounded-lg hover:bg-cyan-500 hover:text-black"
                >
                  <FaExternalLinkAlt />
                  Live Demo
                </a>}
              </div>
            </motion.div>
          ))}

        </div>

      </div>
    </section>
  );
};

export default Projects;