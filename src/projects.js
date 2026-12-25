export const resumeProjects = [
  {
    title: "HireNova AI",
    category: "Recruitment / MERN stack",
    image: "/hirenova.webp",
    description: "Candidates upload a PDF resume to fill in their experience, skills and links. HireNova ranks openings by matching resume keywords to job requirements. Recruiters can publish jobs and review applications.",
    tech: ["MongoDB", "Express.js", "React", "Node.js", "Mongoose", "JWT", "Multer"],
    github: "https://github.com/ashish-s23/hirenova-ai",
    demo: "https://hirenova-ai-portal.netlify.app/",
    bullets: [
      "Built a MERN job portal with application tracking and role-based access for candidates, recruiters and administrators.",
      "Parsed PDF resumes to autofill profiles and ranked jobs by matching resume keywords to job requirements.",
    ],
  },
  {
    title: "Learnova – AI Learning Management System",
    category: "Education / Full stack",
    image: "/learnova.webp",
    description: "Students can ask an AI tutor about their lessons and get feedback on 216 practice questions across 9 courses and 108 checkpoints. Instructors publish courses and track progress.",
    tech: ["React", "Node.js", "Express.js"],
    github: "https://github.com/ashish-s23/ai-learning-management-system",
    demo: "https://learnova-ai-lms.netlify.app/#notes",
    bullets: [
      "Built course publishing, enrollment and progress tracking for instructors and students using React, Node.js and Express.",
      "Integrated a lesson-based AI tutor and server-side quiz grading across 9 courses, 108 checkpoints and 216 questions.",
    ],
  },
];

export const projects = [
  ...resumeProjects,
  {
    title: "Finance Tracker",
    category: "Personal finance / React",
    image: "/finance.webp",
    description: "Users can log income and expenses, review transactions and see where their money goes in a spending chart. Firestore keeps each signed-in user’s dashboard updated in real time.",
    tech: ["React", "Firebase Auth", "Firestore", "Tailwind CSS", "Recharts"],
    github: "https://github.com/ashish-s23/finance-tracker",
    demo: "https://ashish23-finance-tracker.netlify.app/",
  },
];
