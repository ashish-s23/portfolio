import { ChevronDown } from "lucide-react";

export default function Education() {
  return (
    <details id="education" open>
      <summary>Education <ChevronDown size={22} aria-hidden="true" /></summary>
      <div>
        <h3>B.Tech in Computer Science and Engineering</h3>
        <p>ABES Engineering College, Ghaziabad · 2023–2027 (expected)</p>
        <p>AKTU · CGPA 7.4</p>
        <h3>Class XII (CBSE) · 2022 <span aria-hidden="true"> / </span> Class X (CBSE) · 2020</h3>
        <p>Dr. Savita Memorial Global Academy</p>
      </div>
    </details>
  );
}
