const achievements = [
  "3rd Position - ACPC Coding Contest 2025",
  "CodeChef Rating - 1504",
  "LeetCode Rating - 1628",
  "Codeforces Rating - 1165",
  "Global Rank 475 - CodeChef Starters 164",
];

const Achievements = () => {
  return (
    <section className="py-20 bg-slate-900 text-white">
      <h2 className="text-4xl font-bold text-center text-cyan-400 mb-10">
        Achievements
      </h2>

      <div className="max-w-4xl mx-auto grid gap-6">
        {achievements.map((item, index) => (
          <div
            key={index}
            className="bg-slate-800 rounded-xl p-6"
          >
            {item}
          </div>
        ))}
      </div>
    </section>
  );
};

export default Achievements;