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

function Resume() {
 return <section id="resume" className="py-24 bg-slate-950 text-white"><div className="max-w-6xl mx-auto px-6"><p className="section-kicker">Professional profile</p><div className="flex flex-wrap items-center justify-between gap-4"><button onClick={()=>window.print()} className="bg-cyan-300 text-slate-950 font-semibold rounded-xl px-5 py-3">Download Resume (PDF)</button><h2 className="section-heading">Resume</h2></div><article id="resume-document" className="mt-8 bg-white text-slate-900 rounded-xl p-6 sm:p-10 text-sm leading-6 max-w-4xl mx-auto shadow-xl">
 <h1 className="resume-name text-3xl font-bold">Ashish Kumar Singh</h1><p>MERN Stack Developer | Computer Science Undergraduate</p><p><a href="https://github.com/ashish-s23">GitHub</a> · <a href="https://linkedin.com/in/ashishk-singh">LinkedIn</a> · <a href="https://ashishks-portfolio.netlify.app/">Portfolio</a></p>
 <p className="text-center"><a href="https://leetcode.com/u/ashishs23/" target="_blank" rel="noopener noreferrer">LeetCode</a> · <a href="https://www.codechef.com/users/ashishs23" target="_blank" rel="noopener noreferrer">CodeChef</a> · <a href="https://codeforces.com/profile/ashishs07" target="_blank" rel="noopener noreferrer">Codeforces</a></p><h2>Professional Summary</h2><p>Computer Science undergraduate focused on full-stack web development, REST APIs and problem solving using data structures and algorithms.</p>
 <h2>Education</h2><p><strong>ABES Engineering College, Ghaziabad — B.Tech, Computer Science & Engineering</strong> | 2023–2027 | AKTU | CGPA: 7.4</p><p>Dr. Savita Memorial Global Academy — Class XII (2022)</p>
 <h2>Technical Skills</h2><p>JavaScript, C++, Python, React, HTML, CSS, Tailwind CSS, Node.js, Express, REST APIs, MongoDB, Firebase Authentication, Firestore, Recharts, Git, GitHub, DSA, OOP, DBMS, Operating Systems.</p>
 <h2>Experience</h2><p><strong>Web Development Intern — InAmigos Foundation</strong> | July 2026</p><ul><li>Built a multi-section website using an AI-based website generation platform.</li><li>Audited website design, navigation and content; created a personal profile website.</li></ul>
 <h2>Projects</h2><p><strong>Learnova — AI Learning Management System</strong> | React, Node.js, Express · <a href="https://github.com/ashish-s23/ai-learning-management-system" target="_blank" rel="noopener noreferrer">GitHub</a> · <a href="https://learnova-ai-lms.netlify.app/#notes" target="_blank" rel="noopener noreferrer">Live Demo</a></p><ul><li>Developed student and instructor workflows, course publishing, enrollment and progress tracking.</li><li>Integrated a lesson-based AI tutor, server-side quiz grading, 9 courses, 108 lesson checkpoints and 216 practice questions.</li></ul><p><strong>Finance Tracker</strong> | React, Firebase, Firestore, Tailwind CSS, Recharts · <a href="https://ashish23-finance-tracker.netlify.app/" target="_blank" rel="noopener noreferrer">Live Demo</a></p><ul><li>Built a personal finance dashboard with authentication, user-scoped real-time transaction management and spending analytics.</li></ul>
 <h2>Achievements</h2><ul><li>3rd position among 145+ teams in ACPC Coding Contest 2025.</li><li>600+ coding problems solved; LeetCode 1657, CodeChef 1504, Codeforces 1209 (Pupil).</li><li>Global rank 475 in CodeChef Starters 164.</li></ul>
 </article></div></section>;
}

function App() {
  if (new URLSearchParams(window.location.search).get("view") === "resume") return <><div className="max-w-6xl mx-auto px-6 pt-6"><a href="/" className="text-cyan-300">← Back to portfolio</a></div><Resume /></>;
  return (
    <>
      <Navbar />
      <Hero />
      <About />
      <Skills />
      <Projects />
      <CodingProfiles />
      <Achievements />
      <Education />
      <Contact />
      <Footer />
    </>
  );
}

export default App;