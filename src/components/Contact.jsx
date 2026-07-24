import { Mail, Phone, MapPin } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { motion } from "framer-motion";

const Contact = () => {
  return (
    <section
      id="contact"
      className="bg-slate-900 py-24 text-white"
    >
      <div className="max-w-6xl mx-auto px-6">

        <motion.h2
          initial={{ opacity: 0, y: -30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-5xl font-bold text-center text-cyan-400 mb-16"
        >
          Contact Me
        </motion.h2>

        <div className="grid lg:grid-cols-2 gap-12">

          {/* Left Side */}
          <motion.div
            initial={{ opacity: 0, x: -80 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
          >
            <h3 className="text-3xl font-semibold mb-6">
              Let's Connect 👋
            </h3>

            <p className="text-gray-400 mb-10 leading-8">
              I'm always interested in internships, freelance work,
              collaborations, and exciting development opportunities.
              Feel free to contact me anytime.
            </p>

            <div className="space-y-6">

              <div className="flex items-center gap-4">
                <Mail className="text-cyan-400" size={24} />
                <span>ashishsingh1371984@gmail.com</span>
              </div>

              <div className="flex items-center gap-4">
                <Phone className="text-cyan-400" size={24} />
                <span>+91 9305041031</span>
              </div>

              <div className="flex items-center gap-4">
                <MapPin className="text-cyan-400" size={24} />
                <span>Ghaziabad, Uttar Pradesh, India</span>
              </div>

            </div>

            <div className="flex gap-5 mt-10">

              <a
  href="https://github.com/ashish-s23"
  target="_blank"
  rel="noopener noreferrer"
  className="bg-slate-800 p-4 rounded-full hover:bg-cyan-500 hover:text-black duration-300"
>
  <FaGithub size={24} />
</a>

<a
  href="https://linkedin.com/in/ashishk-singh"
  target="_blank"
  rel="noopener noreferrer"
  className="bg-slate-800 p-4 rounded-full hover:bg-cyan-500 hover:text-black duration-300"
>
  <FaLinkedin size={24} />
</a>

            </div>
          </motion.div>

          {/* Right Side */}
          <motion.form
            initial={{ opacity: 0, x: 80 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
            className="bg-slate-800 rounded-2xl p-8 shadow-lg"
          >
            <input
              type="text"
              placeholder="Your Name"
              className="w-full p-4 mb-5 rounded-lg bg-slate-700 outline-none border border-transparent focus:border-cyan-400"
            />

            <input
              type="email"
              placeholder="Your Email"
              className="w-full p-4 mb-5 rounded-lg bg-slate-700 outline-none border border-transparent focus:border-cyan-400"
            />

            <textarea
              rows="6"
              placeholder="Your Message"
              className="w-full p-4 mb-5 rounded-lg bg-slate-700 outline-none border border-transparent focus:border-cyan-400"
            />

            <button
              type="submit"
              className="w-full bg-cyan-500 text-black font-semibold py-4 rounded-lg hover:bg-cyan-400 duration-300"
            >
              Send Message
            </button>
          </motion.form>

        </div>
      </div>
    </section>
  );
};

export default Contact;