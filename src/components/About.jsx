const About = () => {
  return (
    <section
      id="about"
      className="py-20 bg-slate-900 text-white px-5 sm:px-8"
    >
      <div className="max-w-5xl mx-auto">

        <h2 className="text-4xl text-center font-bold text-cyan-400 mb-10">
          About Me
        </h2>

        <p className="text-lg leading-9 text-gray-300">
          I'm studying Computer Science and Engineering at ABES Engineering College. I built HireNova AI so candidates can turn a PDF resume into a profile and find relevant jobs. In Learnova, I built an AI tutor that answers questions using the lesson a student is reading.
        </p>
        <p className="mt-4 text-lg leading-9 text-gray-300">
          Outside web development, I practice algorithms in C++. I've solved 600+ coding problems and placed third among 145+ teams in the 2025 ACPC Coding Contest.
        </p>
        <div id="experience" className="mt-12 scroll-mt-24 bg-slate-800 rounded-2xl p-4 sm:p-8">
          <h2 className="text-3xl font-bold text-cyan-400 mb-4">Experience</h2>
          <h3 className="text-xl font-semibold">Web Development Intern — InAmigos Foundation</h3>
          <p className="text-gray-400 mt-2">July 2026</p>
          <article className="mt-6 rounded-xl border border-slate-700 bg-slate-950/60 p-4 sm:p-5 grid items-center gap-6 md:grid-cols-[42%_1fr]">
            <a href="https://pawcare-donation.netlify.app/" target="_blank" rel="noopener noreferrer"
              className="group block overflow-hidden rounded-lg border border-slate-700">
              <img src="/pawcare.webp" alt="Open the PawCare donation portal" width="960" height="604"
                loading="lazy" decoding="async" className="w-full motion-safe:transition-transform motion-safe:duration-300 group-hover:scale-[1.03]" />
            </a>
            <div>
              <h4 className="text-lg font-semibold">PawCare – Animal Welfare Donation Management System</h4>
              <p className="mt-2 leading-7 text-slate-300">
                I built a dashboard where donors can record contributions to animal rescue and care projects, review their donation history and see how much they’ve given.
              </p>
              <p className="mt-3 text-sm text-cyan-200">React · Firebase Authentication · Cloud Firestore</p>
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
            </div>
          </article>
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
