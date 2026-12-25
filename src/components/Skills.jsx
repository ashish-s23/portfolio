const groups = [
  ["01", "Frontend", ["React.js","JavaScript (ES6+)","HTML5","CSS3","Tailwind CSS","Recharts","Responsive Design"]],
  ["02", "Backend & Database", ["Node.js","Express.js","REST APIs","MongoDB","Mongoose","JWT","Multer","Firebase Authentication","Firestore"]],
  ["03", "Programming Languages", ["JavaScript","C++"]],
  ["04", "Core CS & Tools", ["DSA","OOP","DBMS","Operating Systems","Git","GitHub","VS Code","Postman"]],
];
export default function Skills(){
  return <section id="skills" className="wrap block-section">
    <h2>Technical skills</h2>
    {groups.map(([id,title,skills])=><div className="info-row" key={id}><h3>{title}</h3><p>{skills.join(" · ")}</p></div>)}
  </section>
}
