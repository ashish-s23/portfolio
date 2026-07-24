import { motion } from "framer-motion";
import { FaGithub, FaExternalLinkAlt } from "react-icons/fa";

const projects = [
  {
    title: "Finance Tracker",
    description:
      "A personal finance management application built using React, Firebase, Firestore, and Tailwind CSS. It helps users manage income and expenses with real-time updates.",
    tech: ["React", "Firebase", "Tailwind CSS", "Firestore"],
    github: "https://github.com/ashish-s23",
    demo: "https://ashish23-finance-tracker.netlify.app/",
  },
  {
    title: "Quiz Application",
    description:
      "A React-based quiz application with multiple-choice questions, timer, score calculation, and result generation.",
    tech: ["React", "JavaScript", "CSS"],
    github: "https://github.com/ashish-s23/ReactJS-Project/tree/main/Quiz-App",
    demo: "https://reactjs-project-quizapp.netlify.app/",
  },
  {
    title: "Campus Location Finder",
    description:
      "A web application that helps students locate classrooms, labs, departments, and other campus facilities.",
    tech: ["HTML", "CSS", "JavaScript"],
    github: "https://github.com/ashish-s23",
    demo: "https://campuslocationfinder.netlify.app/",
  },
];

const Projects = () => {
  return (
    <section id="projects" className="bg-slate-900 py-24 text-white">
      <div className="max-w-7xl mx-auto px-6">

        <h2 className="text-5xl font-bold text-center text-cyan-400 mb-16">
          Projects
        </h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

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
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 bg-cyan-500 text-black px-4 py-2 rounded-lg hover:bg-cyan-400"
                >
                  <FaGithub />
                  GitHub
                </a>

                <a
                  href={project.demo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 border border-cyan-400 px-4 py-2 rounded-lg hover:bg-cyan-500 hover:text-black"
                >
                  <FaExternalLinkAlt />
                  Live
                </a>
              </div>
            </motion.div>
          ))}

        </div>

      </div>
    </section>
  );
};

export default Projects;