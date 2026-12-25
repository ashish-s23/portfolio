import { SiLeetcode, SiCodechef, SiCodeforces } from "react-icons/si";
const profiles = [
  {name:"LeetCode",handle:"ashish_s23",rating:"1657",detail:"Peak rating",icon:SiLeetcode,color:"text-amber-400",url:"https://leetcode.com/u/ashish_s23/"},
  {name:"CodeChef",handle:"ashish_s23",rating:"1504",detail:"Peak rating",icon:SiCodechef,color:"text-orange-300",url:"https://www.codechef.com/users/ashish_s23"},
  {name:"Codeforces",handle:"ashish_s07",rating:"1209",detail:"Peak rating · Pupil",icon:SiCodeforces,color:"text-blue-400",url:"https://codeforces.com/profile/ashish_s07"},
];
export default function CodingProfiles(){
  return <section id="coding" className="wrap block-section">
    <h2>Competitive programming</h2>
    <div className="three">{profiles.map(({icon:Icon,...p})=>
      <a key={p.name} href={p.url} target="_blank" rel="noreferrer">
        <h3><Icon/>{p.name} ↗</h3>
        <p>@{p.handle}</p><strong>{p.rating}</strong><p>{p.detail}</p>
      </a>)}</div>
  </section>
}
