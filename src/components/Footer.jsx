import { FaGithub, FaLinkedinIn } from "react-icons/fa";
import { Mail } from "lucide-react";
export default function Footer(){
  return <footer>
    <a href="#home" className="wordmark">Ashish Kumar Singh<span>.</span></a>
    <p>Designed and built by Ashish Kumar Singh</p>
    <div>
      <a href="mailto:ashishsingh1371984@gmail.com" aria-label="Email"><Mail size={18}/></a>
      <a href="https://github.com/ashish-s23" aria-label="GitHub"><FaGithub/></a>
      <a href="https://www.linkedin.com/in/ashishk-singh/" aria-label="LinkedIn"><FaLinkedinIn/></a>
    </div>
  </footer>
}
