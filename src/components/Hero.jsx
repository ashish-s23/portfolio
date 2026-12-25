import { FaGithub, FaLinkedin } from "react-icons/fa";
import { motion } from "framer-motion";
import { projects } from "../projects";

export default function Hero() {
  return (
    <section id="home" className="hero-shell text-white px-6 pt-32 pb-20">
      <div className="max-w-6xl mx-auto grid md:grid-cols-[1.3fr_1fr] items-center gap-12">
        <motion.div initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} transition={{duration:.6}}>
          <p className="text-cyan-300 uppercase tracking-[.2em] text-xs font-semibold mb-5">Computer Science · Full-stack development</p>
          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight leading-tight">Ashish Kumar <span className="text-cyan-300">Singh.</span></h1>
          <h2 className="text-xl sm:text-2xl text-slate-200 mt-5">MERN Stack Developer & Problem Solver</h2>
          <p className="mt-5 text-slate-400 leading-8 max-w-xl">I build full-stack applications with MongoDB, Express, React and Node.js. My latest project, HireNova AI, matches candidates with jobs using their resumes.</p>
          <div className="flex flex-wrap gap-3 mt-8">
            <a href="#projects" className="bg-cyan-300 text-slate-950 font-semibold px-6 py-3 rounded-xl hover:bg-cyan-200">Explore my work ↗</a>
            <a href="#contact" className="border border-slate-600 px-6 py-3 rounded-xl hover:border-cyan-300">Get in touch</a>
            <a href="/?view=resume" target="_blank" rel="noopener noreferrer" className="border border-cyan-300 text-cyan-300 px-6 py-3 rounded-xl hover:bg-slate-800">View Resume</a>
          </div>
          <div className="flex gap-5 mt-7 text-2xl text-slate-300">
            <a href="https://github.com/ashish-s23" aria-label="GitHub"><FaGithub /></a>
            <a href="https://www.linkedin.com/in/ashishk-singh/" aria-label="LinkedIn"><FaLinkedin /></a>
          </div>
        </motion.div>
        <div className="max-w-sm w-full mx-auto rounded-[2rem] p-3 border border-slate-700 bg-slate-900/70 shadow-2xl">
          <img src="/profile.jpeg" alt="Ashish Kumar Singh" className="w-full aspect-square object-cover rounded-[1.5rem]" />
          <div className="px-4 py-4"><p className="font-semibold">ABES Engineering College</p><p className="text-sm text-slate-400 mt-1">Computer Science &amp; Engineering · 2027</p></div>
        </div>
      </div>
      <div className="max-w-6xl mx-auto grid grid-cols-3 gap-3 mt-14">
        {[["600+","Problems solved"],["3rd","ACPC 2025 rank"],[projects.length,"Featured projects"]].map(([value,label])=><div key={label} className="border border-slate-700 rounded-2xl p-4 sm:p-6 bg-slate-900/70"><p className="text-2xl sm:text-4xl font-bold text-cyan-300">{value}</p><p className="text-xs sm:text-sm text-slate-400 mt-2">{label}</p></div>)}
      </div>
    </section>
  );
}
