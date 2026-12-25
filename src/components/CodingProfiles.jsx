import { SiLeetcode, SiCodechef, SiCodeforces } from "react-icons/si";
import { ArrowUpRight } from "lucide-react";

const profiles = [
  { name: "LeetCode", handle: "ashish_s23", rating: 1657, icon: SiLeetcode, color: "text-amber-400", url: "https://leetcode.com/u/ashish_s23/" },
  { name: "CodeChef", handle: "ashish_s23", rating: 1504, contest: "Global rank 475 · CodeChef Starters 164", icon: SiCodechef, color: "text-orange-300", url: "https://www.codechef.com/users/ashish_s23" },
  { name: "Codeforces", handle: "ashish_s07", rating: 1209, icon: SiCodeforces, color: "text-blue-400", url: "https://codeforces.com/profile/ashish_s07", rank: "Pupil" },
];

export default function CodingProfiles() {
  return (
    <section id="coding" aria-label="Competitive programming profiles"
      className="mt-8 grid gap-5 md:grid-cols-3">
      {profiles.map(({ name, handle, icon: Icon, color, rating, url, rank, contest }) => (
        <a key={name} href={url} target="_blank" rel="noopener noreferrer"
          className="portfolio-panel group block p-6">
          <div className="flex items-center justify-between">
            <Icon className={color} size={30} aria-hidden="true" />
            <ArrowUpRight size={16} className="text-slate-400 group-hover:text-cyan-300" aria-hidden="true" />
          </div>
          <h3 className="mt-5 text-xl font-semibold">{name}</h3>
          <p className="text-sm text-slate-400">@{handle}</p>
          <p className="mt-6 text-4xl font-bold tabular-nums">{rating}</p>
          <p className="mt-1 text-sm text-cyan-300">Peak rating{rank && " · " + rank}</p>
          {contest && <p className="mt-2 text-xs text-slate-300">{contest}</p>}
        </a>
      ))}
    </section>
  );
}
