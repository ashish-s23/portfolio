import { GraduationCap } from "lucide-react";
const education=[{degree:"B.Tech in Computer Science & Engineering",institute:"ABES Engineering College, Ghaziabad",year:"2023 – 2027",detail:"AKTU · CGPA: 7.4"},{degree:"Secondary (CBSE)",institute:"Dr. Savita Memorial Global Academy",year:"2020",detail:"Class X"}];
export default function Education(){
  return <section id="education" className="wrap block-section">
    <h2>Education</h2>
    {education.map(e=><div className="info-row" key={e.year}><h3><GraduationCap/>{e.year}</h3>
      <div><h3>{e.degree}</h3><p>{e.institute} · {e.detail}</p></div></div>)}
  </section>
}
