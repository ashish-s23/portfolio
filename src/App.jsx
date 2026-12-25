import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import CodingProfiles from "./components/CodingProfiles";
import Achievements from "./components/Achievements";
import Education from "./components/Education";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

import { resumeProjects } from "./projects";

function Resume() {
 return <section id="resume" className="py-24 bg-slate-950 text-white"><div className="max-w-6xl mx-auto px-6"><p className="section-kicker">Professional profile</p><div className="flex flex-wrap items-center justify-between gap-4"><button onClick={()=>window.print()} className="bg-[#ff8779] text-slate-950 font-semibold rounded-xl px-5 py-3">Download Resume (PDF)</button><h2 className="section-heading">Resume</h2></div><article id="resume-document" className="mt-8 bg-white text-slate-900 rounded-xl p-6 sm:p-10 text-sm leading-6 max-w-4xl mx-auto shadow-xl">
 <h1 className="resume-name text-3xl font-bold">Ashish Kumar Singh</h1><p>MERN Stack Developer | Computer Science Undergraduate</p><p><a href="https://github.com/ashish-s23">GitHub</a> · <a href="https://linkedin.com/in/ashishk-singh">LinkedIn</a> · <a href="https://ashishks-portfolio.netlify.app/">Portfolio</a></p>
 <h2>Professional Summary</h2><p>Computer Science undergraduate at ABES Engineering College. I built HireNova AI to help candidates find jobs using their resumes and Learnova to help students practice course material. I also reviewed website usability during a web development internship at InAmigos Foundation.</p>
 <h2>Education</h2><p><strong>ABES Engineering College, Ghaziabad — B.Tech, Computer Science & Engineering</strong> | 2023–2027 | AKTU | CGPA: 7.4</p>
 <h2>Technical Skills</h2><p>JavaScript, C++, React, HTML, CSS, Tailwind CSS, Node.js, Express, REST APIs, MongoDB, Mongoose, JWT, Multer, Postman, Firebase Authentication, Firestore, Recharts, Git, GitHub, DSA, OOP, DBMS, Operating Systems.</p>
 <h2>Experience</h2><p><strong>Web Development Intern — InAmigos Foundation</strong> | July 2026</p><ul><li>Built a multi-section website using an AI-based website generation platform.</li><li>Audited website design, navigation and content; created a personal profile website.</li></ul>
 <h2>Projects</h2>
 {resumeProjects.map(project => (
   <div key={project.title}>
     <p><strong>{project.title}</strong> · <a href={project.github} target="_blank" rel="noopener noreferrer">GitHub</a> · <a href={project.demo} target="_blank" rel="noopener noreferrer">Live Demo</a></p>
     <ul>{project.bullets.map(bullet => <li key={bullet}>{bullet}</li>)}</ul>
   </div>
 ))}
 <h2>Achievements</h2><ul><li>3rd position among 145+ teams in ACPC Coding Contest 2025.</li><li>600+ coding problems solved; <a href="https://leetcode.com/u/ashish_s23/" target="_blank" rel="noopener noreferrer">LeetCode</a> 1657, <a href="https://www.codechef.com/users/ashish_s23" target="_blank" rel="noopener noreferrer">CodeChef</a> 1504, <a href="https://codeforces.com/profile/ashish_s07" target="_blank" rel="noopener noreferrer">Codeforces</a> 1209 (Pupil).</li><li>Global rank 475 in CodeChef Starters 164.</li></ul>
 </article></div></section>;
}

function App() {
  if (new URLSearchParams(window.location.search).get("view") === "resume") return <><div className="max-w-6xl mx-auto px-6 pt-6"><a href="/" className="text-[#ff8779]">← Back to portfolio</a></div><Resume /></>;
  return (
    <>
      <Navbar />
      <Hero />
      <About />
      <Projects />
      <Skills />
      <CodingProfiles />
      <Achievements />
      <Education />
      <Contact />
      <Footer />
    </>
  );
}

export default App;
