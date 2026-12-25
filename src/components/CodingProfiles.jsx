import { SiLeetcode, SiCodechef, SiCodeforces } from "react-icons/si";
import { FaGithub } from "react-icons/fa";
const profiles = [
  {name:"LeetCode",handle:"ashish_s23",rating:"1657",detail:"Peak rating",icon:SiLeetcode,color:"text-amber-400",url:"https://leetcode.com/u/ashish_s23/"},
  {name:"CodeChef",handle:"ashish_s23",rating:"1504",detail:"Peak rating",icon:SiCodechef,color:"text-orange-300",url:"https://www.codechef.com/users/ashish_s23"},
  {name:"Codeforces",handle:"ashish_s07",rating:"1209",detail:"Peak rating · Pupil",icon:SiCodeforces,color:"text-blue-400",url:"https://codeforces.com/profile/ashish_s07"},
];
export default function CodingProfiles(){
 return <section id="coding" className="py-24 bg-slate-950 text-white"><div className="max-w-6xl mx-auto px-6">
 <p className="section-kicker">Problem solving / DSA</p><h2 className="section-heading">Competitive Programming</h2>
 <div className="portfolio-panel p-7 mt-10 flex flex-wrap items-center justify-between gap-5"><div><p className="text-5xl font-bold text-cyan-300">600+</p><p className="text-slate-400 mt-2">Problems solved across coding platforms</p></div><a href="https://github.com/ashish-s23" target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 border border-slate-600 rounded-xl px-5 py-3"><FaGithub/> GitHub profile ↗</a></div>
 <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 mt-5">{profiles.map(p=><a key={p.name} href={p.url} target="_blank" rel="noopener noreferrer" className="portfolio-panel p-6 block"><div className="flex items-center justify-between"><p.icon className={p.color+" text-3xl"}/><span className="text-slate-400">↗</span></div><h3 className="text-xl font-semibold mt-5">{p.name}</h3><p className="text-sm text-slate-400">@{p.handle}</p><p className="text-4xl font-bold mt-6">{p.rating}</p><p className="text-sm text-cyan-300 mt-1">{p.detail}</p></a>)}</div>
 </div></section>;
}