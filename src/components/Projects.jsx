import { motion } from "framer-motion";
import { FaGithub, FaExternalLinkAlt } from "react-icons/fa";

import { projects } from "../projects";

const Projects = () => {
  return (
    <section id="projects" className="bg-slate-950 py-24 text-white">
      <div className="max-w-7xl mx-auto px-6">

        <p className="section-kicker">Selected work / 01–{String(projects.length).padStart(2, "0")}</p><h2 className="section-heading mb-10">Featured Projects</h2>

        <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-6">

          {projects.map((project) => (
            <motion.div
              key={project.title}
              whileHover={{ y: -10 }}
              className="portfolio-panel p-5 sm:p-6 flex flex-col md:max-xl:last:col-span-2 md:max-xl:last:justify-self-center md:max-xl:last:w-[calc(50%_-_0.75rem)]"
            >
              <div className="rounded-xl bg-slate-950 border border-slate-700 p-3 sm:p-5 mb-6">
                <p className="uppercase text-xs tracking-widest text-cyan-300 mb-4">{project.category}</p>
                <div className="grid grid-cols-3 gap-2">
                  {project.highlights.map(([value, label]) => (
                    <div key={label} className="rounded-lg bg-slate-800 px-1 py-3 text-center">
                      <p className="text-xl font-bold text-cyan-300">{value}</p>
                      <p className="text-xs text-slate-300 mt-1 [overflow-wrap:anywhere]">{label}</p>
                    </div>
                  ))}
                </div>
              </div>
              <h3 className="text-2xl font-bold mb-4">
                {project.title}
              </h3>

              <p className="text-slate-300 leading-7">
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

              <div className="flex flex-wrap gap-3 mt-auto pt-8">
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
