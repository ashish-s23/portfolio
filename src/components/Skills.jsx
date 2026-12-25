const groups = [
  ["01", "Frontend", ["React.js","JavaScript (ES6+)","HTML5","CSS3","Tailwind CSS","Recharts","Responsive Design"]],
  ["02", "Backend & Database", ["Node.js","Express.js","REST APIs","MongoDB","Mongoose","JWT","Multer","Firebase Authentication","Firestore"]],
  ["03", "Programming Languages", ["JavaScript","C++"]],
  ["04", "Core CS & Tools", ["DSA","OOP","DBMS","Operating Systems","Git","GitHub","VS Code","Postman"]],
];
export default function Skills() {
  return <section id="skills" className="py-24 text-white bg-slate-950"><div className="max-w-6xl mx-auto px-6">
    <p className="section-kicker">Technical toolkit</p><h2 className="section-heading">My Skills</h2>
    <div className="grid md:grid-cols-2 gap-5 mt-10">{groups.map(([number,title,skills])=><article key={title} className="portfolio-panel p-7"><p className="text-cyan-300 text-xs tracking-widest mb-4">{number} /</p><h3 className="text-xl font-semibold mb-5">{title}</h3><div className="flex flex-wrap gap-2">{skills.map(skill=><span key={skill} className="rounded-lg border border-slate-700 bg-slate-950/60 text-slate-200 px-3 py-2 text-sm">{skill}</span>)}</div></article>)}</div>
  </div></section>;
}
