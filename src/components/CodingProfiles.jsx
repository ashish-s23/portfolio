import { motion } from "framer-motion";
import {
  FaGithub,
  FaCode,
} from "react-icons/fa";
import {
  SiLeetcode,
  SiCodechef,
  SiCodeforces,
} from "react-icons/si";

const profiles = [
  {
    name: "LeetCode",
    username: "ashishs23",
    rating: "Max Rating: 1628",
    icon: <SiLeetcode />,
    color: "text-yellow-400",
    link: "https://leetcode.com/u/ashishs23/",
  },
  {
    name: "CodeChef",
    username: "ashishs23",
    rating: "Max Rating: 1504",
    icon: <SiCodechef />,
    color: "text-amber-500",
    link: "https://www.codechef.com/users/ashishs23",
  },
  {
    name: "Codeforces",
    username: "ashishs07",
    rating: "Max Rating: 1165",
    icon: <SiCodeforces />,
    color: "text-blue-400",
    link: "https://codeforces.com/profile/ashishs07",
  },
  {
    name: "GitHub",
    username: "ashish-s23",
    rating: "Projects & Open Source",
    icon: <FaGithub />,
    color: "text-white",
    link: "https://github.com/ashish-s23",
  },
];

const CodingProfiles = () => {
  return (
    <section id="coding" className="bg-slate-900 py-24 text-white">
      <div className="max-w-7xl mx-auto px-6">

        <motion.h2
          initial={{ opacity: 0, y: -40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-5xl font-bold text-center text-cyan-400 mb-16"
        >
          Coding Profiles
        </motion.h2>

        <div className="grid lg:grid-cols-4 md:grid-cols-2 gap-8">

          {profiles.map((profile, index) => (
            <motion.a
              key={index}
              href={profile.link}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.05 }}
              className="bg-slate-800 rounded-2xl p-8 text-center border border-slate-700 hover:border-cyan-400 duration-300 shadow-lg"
            >
              <div className={`text-6xl mb-5 ${profile.color}`}>
                {profile.icon}
              </div>

              <h3 className="text-2xl font-bold">
                {profile.name}
              </h3>

              <p className="text-gray-400 mt-3">
                @{profile.username}
              </p>

              <p className="mt-4 text-cyan-400 font-semibold">
                {profile.rating}
              </p>

              <button className="mt-6 bg-cyan-500 text-black px-5 py-2 rounded-lg hover:bg-cyan-400">
                Visit Profile
              </button>
            </motion.a>
          ))}

        </div>

        <div className="mt-16 bg-slate-800 rounded-2xl p-8 text-center">
          <FaCode className="text-5xl mx-auto text-cyan-400 mb-4" />

          <h3 className="text-3xl font-bold">
            Competitive Programming
          </h3>

          <p className="text-gray-400 mt-4 leading-8">
            Passionate about solving Data Structures & Algorithms problems
            and regularly participating in programming contests on
            LeetCode, CodeChef, and Codeforces.
          </p>
        </div>

      </div>
    </section>
  );
};

export default CodingProfiles;