const About = () => {
  return (
    <section
      id="about"
      className="py-20 bg-slate-900 text-white px-8"
    >
      <div className="max-w-5xl mx-auto">

        <h2 className="text-4xl text-center font-bold text-cyan-400 mb-10">
          About Me
        </h2>

        <p className="text-lg leading-9 text-gray-300">
          I'm pursuing B.Tech in Computer Science at ABES Engineering College. I build React interfaces, REST APIs with Node.js and Express, and applications using MongoDB and Firebase. My projects include Learnova and Finance Tracker. I have solved 600+ competitive programming problems and secured third place among 145+ teams in ACPC 2025.
        </p>
        <div id="experience" className="mt-12 scroll-mt-24 bg-slate-800 rounded-2xl p-8">
          <h2 className="text-3xl font-bold text-cyan-400 mb-4">Experience</h2>
          <h3 className="text-xl font-semibold">Web Development Intern — InAmigos Foundation</h3>
          <p className="text-gray-400 mt-2">July 2026</p>
          <ul className="list-disc pl-5 mt-4 space-y-2 text-gray-300">
            <li>Built a multi-section website using an AI-based website generation platform.</li>
            <li>Audited the foundation website for design, navigation, content and user experience improvements.</li>
            <li>Created a personal profile website.</li>
          </ul>
        </div>

      </div>
    </section>
  );
};

export default About;