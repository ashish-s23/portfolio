import { FaGithub, FaLinkedin } from "react-icons/fa";

export default function Footer() {
  const links = [["About","#about"],["Skills","#skills"],["Projects","#projects"],["Experience","#experience"],["Contact","#contact"]];
  return (
    <footer className="bg-slate-950 text-slate-300 border-t border-slate-800">
      <div className="max-w-6xl mx-auto px-6 py-12">
        <div className="grid md:grid-cols-[1.5fr_1fr_1fr] gap-10">
          <div>
            <a href="#home" className="text-2xl font-bold tracking-tight text-white">Ashish<span className="text-cyan-300">.</span></a>
            <p className="mt-4 font-medium text-slate-200">MERN Stack Developer & Problem Solver</p>
            <p className="text-sm text-slate-400 leading-7 mt-2 max-w-sm">Building responsive web applications and exploring solutions through code.</p>
          </div>
          <div>
            <h2 className="section-kicker">Explore</h2>
            <nav aria-label="Footer navigation" className="grid grid-cols-2 gap-3 text-sm mt-4">
              {links.map(([name,href])=><a key={href} href={href} className="hover:text-cyan-300">{name}</a>)}
            </nav>
          </div>
          <div>
            <h2 className="section-kicker">Connect</h2>
            <div className="flex gap-3 mt-4">
              <a href="https://github.com/ashish-s23" target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="p-3 rounded-xl border border-slate-700 hover:border-cyan-300 hover:text-cyan-300"><FaGithub size={20}/></a>
              <a href="https://www.linkedin.com/in/ashishk-singh/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="p-3 rounded-xl border border-slate-700 hover:border-cyan-300 hover:text-cyan-300"><FaLinkedin size={20}/></a>
            </div>
          </div>
        </div>
        <div className="border-t border-slate-800 mt-10 pt-6 flex flex-wrap items-center justify-between gap-4 text-sm text-slate-400">
          <p>© {new Date().getFullYear()} Ashish Kumar Singh. All rights reserved.</p>
          <a href="#home" className="rounded-lg border border-slate-700 px-4 py-2 hover:text-cyan-300 hover:border-cyan-300">Back to top ↑</a>
        </div>
      </div>
    </footer>
  );
}
