import { Trophy, Award, Code } from "lucide-react";
const items=[{icon:Trophy,value:"3rd",title:"ACPC Coding Contest 2025",detail:"Placed among 145+ teams at ABES Engineering College."},{icon:Award,value:"#475",title:"CodeChef Starters 164",detail:"Global contest rank."},{icon:Code,value:"600+",title:"Competitive programming",detail:"Problems solved across coding platforms."}];
export default function Achievements(){
  return <section id="achievements" className="wrap block-section">
    <h2>Achievements</h2>
    {items.map(({icon:Icon,...item})=><div className="info-row" key={item.title}><h3><Icon/>{item.value}</h3><p>{item.title} · {item.detail}</p></div>)}
  </section>
}
