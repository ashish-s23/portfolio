import Achievements from "./Achievements";
import CodingProfiles from "./CodingProfiles";
import Education from "./Education";
import "./About.css";

export default function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="bg-slate-950 py-24 text-white">
      <div className="max-w-6xl mx-auto px-6">
        <p className="section-kicker">Developer profile</p>
        <h2 id="about-title" className="section-heading">About Me</h2>
        <div className="mt-6 space-y-4 text-base leading-7 text-slate-300">
          <p>
            I’m a final-year computer science student at <strong>ABES Engineering College</strong>.
            I like working on both sides of a web app, from the React components people see
            to the Express routes that handle their data.
          </p>
          <Achievements />
        </div>
        <CodingProfiles />
        <Education />
        <div id="experience" className="mt-20 scroll-mt-24">
          <h2 className="section-heading mb-6">Experience</h2>
          <h3 className="text-xl font-semibold">Web Development Intern — InAmigos Foundation</h3>
          <p className="text-slate-400 mt-2">July 2026</p>
          <article className="portfolio-panel mt-6 p-6">
            <h4 className="text-lg font-semibold">PawCare – Animal Welfare Donation Management System</h4>
            <p className="mt-2 leading-7 text-slate-300">
              I built a dashboard where donors can record contributions to animal rescue and care projects, review their donation history and see how much they’ve given.
            </p>
            <p className="mt-3 text-sm text-cyan-300">React · Firebase Authentication · Cloud Firestore</p>
            <div className="mt-5 flex flex-wrap gap-3 text-sm font-medium">
              <a href="https://pawcare-donation.netlify.app/" target="_blank" rel="noopener noreferrer"
                className="rounded-lg bg-cyan-300 px-4 py-3 text-slate-950 hover:bg-cyan-200">
                Live Demo ↗
              </a>
              <a href="https://github.com/ashish-s23/Donation-Management" target="_blank" rel="noopener noreferrer"
                className="rounded-lg border border-cyan-300 px-4 py-3 text-cyan-300 hover:bg-slate-800">
                GitHub ↗
              </a>
            </div>
          </article>
          <ul className="list-disc pl-5 mt-4 space-y-2 text-slate-300">
            <li>Built a multi-section website using an AI-based website generation platform.</li>
            <li>Audited the foundation website for design, navigation, content and user experience improvements.</li>
            <li>Created a personal profile website.</li>
          </ul>
        </div>

      </div>
    </section>
  );
}
