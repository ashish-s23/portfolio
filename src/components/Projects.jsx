import { ArrowUpRight } from "lucide-react";
import { projects } from "../projects";

function Work({item, reverse, children}){
  return <article className={"duo work"+(reverse?" reverse":"")}>
    <div>
      <h3>{item.title}</h3>
      <ul className="tags">{item.tech.map(t=><li key={t}>{t}</li>)}</ul>
      <p>{item.description}</p>
      {children}
      <div className="actions">
        <a className="cta" href={item.github} target="_blank" rel="noreferrer">View GitHub</a>
        <a className="demo" href={item.demo} target="_blank" rel="noreferrer">View project <ArrowUpRight size={17}/></a>
      </div>
    </div>
    <a className="preview" href={item.demo} target="_blank" rel="noreferrer">
      <img src={item.image} loading="lazy" alt={"Open "+item.title+" demo"}/>
    </a>
  </article>
}

const pawcare = {
  title:"PawCare",
  tech:["React","Firebase Auth","Firestore"],
  description:"I built an animal welfare donation dashboard where donors can record contributions to rescue projects, review their donation history and see how much they’ve given.",
  image:"/pawcare.webp", github:"https://github.com/ashish-s23/Donation-Management", demo:"https://pawcare-donation.netlify.app/"
};

export default function Projects(){
  return <div className="wrap">
    <section id="projects">
      <h2 className="center-title">Projects</h2>
      {projects.map((item,i)=><Work key={item.title} item={item} reverse={i%2===1}/>)}
    </section>
    <section id="experience">
      <h2 className="center-title">Experience</h2>
      <p className="intern">Web Development Intern · InAmigos Foundation · July 2026</p>
      <Work item={pawcare} reverse>
        <p>I also reviewed the foundation’s website for navigation and usability issues and built a personal profile site.</p>
      </Work>
    </section>
  </div>
}
