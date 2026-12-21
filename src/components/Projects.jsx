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

        <h2 className="text-5xl font-bold text-center text-cyan-400 mb-16">
          Projects
        </h2>

        <div className="grid md:grid-cols-2 gap-8">

          {projects.map((project, index) => (
            <motion.div
              key={index}
              whileHover={{ y: -10 }}
              className="bg-slate-800 rounded-2xl p-8 border border-slate-700 hover:border-cyan-400 duration-300 shadow-lg"
            >
              <h3 className="text-2xl font-bold mb-4">
                {project.title}
              </h3>

              <p className="text-gray-400 leading-7">
                {project.description}
              </p>

              <div className="flex flex-wrap gap-2 mt-6">
                {project.tech.map((tech) => (
                  <span
                    key={tech}
                    className="bg-cyan-500 text-black px-3 py-1 rounded-full text-sm font-medium"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div className="flex gap-4 mt-8">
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
                  Live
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