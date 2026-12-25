import { SiLeetcode, SiCodechef, SiCodeforces } from "react-icons/si";
import { ArrowUpRight } from "lucide-react";

const profiles = [
  { name: "LeetCode", rating: 1657, icon: SiLeetcode, url: "https://leetcode.com/u/ashish_s23/" },
  { name: "CodeChef", rating: 1504, icon: SiCodechef, url: "https://www.codechef.com/users/ashish_s23" },
  { name: "Codeforces", rating: 1209, icon: SiCodeforces, url: "https://codeforces.com/profile/ashish_s07" },
];

export default function CodingProfiles() {
  return (
    <section id="coding" aria-labelledby="ratings-title">
      <h2 id="ratings-title">Peak contest ratings</h2>
      <div className="rating-list">
        {profiles.map(({ name, icon: Icon, rating, url }) => (
          <a href={url} key={name} target="_blank" rel="noopener noreferrer">
            <span><Icon aria-hidden="true" />{name}<ArrowUpRight aria-hidden="true" /></span>
            <strong>{rating}</strong>
          </a>
        ))}
      </div>
    </section>
  );
}
