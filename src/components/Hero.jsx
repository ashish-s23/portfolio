import { FaGithub, FaLinkedin, FaInstagram } from "react-icons/fa";
import { motion } from "framer-motion";

const Hero = () => {
  return (
    <section
      id="home"
      className="min-h-screen flex flex-col md:flex-row items-center justify-center bg-slate-950 text-white px-8"
    >
      <motion.div
        className="flex-1"
        initial={{ opacity: 0, x: -80 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 1 }}
      >
       <h3 className="text-cyan-400 text-xl mb-3">
  Hello, I'm
</h3>

<h1 className="text-6xl font-bold">
  Ashish Kumar Singh
</h1>

<h2 className="text-3xl text-gray-300 mt-4">
  Frontend Developer | React Developer | Competitive Programmer
</h2>

<p className="mt-6 text-gray-400 max-w-xl">
Passionate Computer Science student at ABES Engineering College with experience
building React applications and solving Data Structures & Algorithms problems.
I enjoy creating modern, responsive, and user-friendly web applications.
</p>

        <div className="flex gap-4 mt-8">
          <a
            href="#projects"
            className="bg-cyan-500 px-6 py-3 rounded-lg hover:bg-cyan-600"
          >
            View Projects
          </a>

          {/* <a
            href="/resume.pdf"
            className="border border-cyan-500 px-6 py-3 rounded-lg hover:bg-cyan-500"
          >
            Resume
          </a> */}
        </div>

        <div className="flex gap-6 mt-8 text-3xl">
          <FaGithub className="cursor-pointer hover:text-cyan-400" />
          <FaLinkedin className="cursor-pointer hover:text-cyan-400" />
          {/* <FaInstagram className="cursor-pointer hover:text-cyan-400" /> */}
        </div>
      </motion.div>

      <motion.div
  className="flex-1 flex justify-center mt-12 md:mt-0"
  initial={{ opacity: 0, x: 80 }}
  animate={{ opacity: 1, x: 0 }}
  transition={{ duration: 0.8 }}
>
  <div className="relative">

    {/* Background Glow */}
    <div className="absolute -inset-4 rounded-full bg-gradient-to-r from-purple-600 via-pink-500 to-orange-400 blur-2xl opacity-40 animate-pulse"></div>

    {/* Rotating Border */}
    <div className="absolute -inset-2 rounded-full bg-gradient-to-r from-purple-500 via-pink-500 to-orange-400 animate-spin [animation-duration:8s]"></div>

    {/* Image */}
    <div className="relative rounded-full p-2 bg-slate-900">
      <img
        src="/profile.jpeg"
        alt="Profile"
        className="w-80 h-80 object-cover rounded-full border-4 border-slate-900"
      />
    </div>

  </div>
</motion.div>
    </section>
  );
};

export default Hero;