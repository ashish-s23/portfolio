import {
  FaGithub,
  FaLinkedin,
  FaInstagram,
} from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-slate-950 py-8 text-center text-white">

      <h2 className="text-2xl font-bold text-cyan-400">
        Ashish Singh
      </h2>

      <p className="text-gray-400 mt-3">
        Frontend Developer | React Developer | UI Designer
      </p>

      <div className="flex justify-center gap-6 text-3xl mt-6">

        <a href="https://github.com/ashish-s23">
          <FaGithub className="hover:text-cyan-400" />
        </a>

        <a href="https://www.linkedin.com/in/ashishk-singh/">
          <FaLinkedin className="hover:text-cyan-400" />
        </a>

        {/* <a href="#">
          <FaInstagram className="hover:text-cyan-400" />
        </a> */}

      </div>

      <p className="mt-8 text-gray-500">
        © {new Date().getFullYear()} Ashish Singh. All Rights Reserved.
      </p>

    </footer>
  );
};

export default Footer;