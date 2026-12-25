import { MonitorCog, Database, CodeXml } from "lucide-react";
import { projects } from "../projects";

export default function About(){
  return <section id="about" className="wrap duo about">
    <div className="services">
      <a href="#projects"><MonitorCog/>Web Development</a>
      <a href="#skills"><Database/>Backend &amp; APIs</a>
      <a href="#coding"><CodeXml/>Competitive Programming</a>
    </div>
    <div>
      <h2>About me</h2>
      <p>I’m a Computer Science student at ABES Engineering College in Ghaziabad. I build full-stack apps with React, Node.js, Express and MongoDB. Outside web development, I practice algorithms in C++.</p>
      <div className="metrics">
        <a href="#coding"><strong>600<span>+</span></strong>Problems solved</a>
        <a href="#achievements"><strong>3<span>rd</span></strong>ACPC 2025</a>
        <a href="#projects"><strong>0{projects.length}</strong>Featured projects</a>
      </div>
    </div>
  </section>
}
