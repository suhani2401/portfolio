export const data = {
  name: "Suhani Patel",
  role: "Software Developer · MERN Stack",
  location: "Surat, Gujarat, India",
  email: "patelsuhanik24@gmail.com",
  phone: "+91 91064 74033",
  linkedin: "https://linkedin.com/in/patelsuhani24",
  github: "https://github.com/suhani2401",
  summary:
    "Results-driven full stack developer with 1+ year of experience building scalable web apps — from accessibility-focused e-learning platforms to real-time scheduling systems. I love clean code and impactful user experiences.",

  stats: [
    { num: "1+", label: "Year of experience" },
    { num: "5+", label: "Projects shipped" },
    { num: "2", label: "Companies worked at" },
    { num: "7.86", label: "B.Tech CGPA" },
  ],

  skills: [
    { icon: "⚛️", name: "React.js", cat: "Frontend", level: 90 },
    { icon: "🟢", name: "Node.js", cat: "Backend", level: 87 },
    { icon: "🔴", name: "Redux", cat: "State Mgmt", level: 82 },
    { icon: "⚡", name: "Express.js", cat: "Backend", level: 85 },
    { icon: "🐘", name: "PostgreSQL", cat: "Database", level: 80 },
    { icon: "🍃", name: "MongoDB", cat: "Database", level: 80 },
    { icon: "💨", name: "Tailwind CSS", cat: "Styling", level: 88 },
    { icon: "🔌", name: "Socket.io", cat: "Real-time", level: 75 },
    { icon: "🔗", name: "Sequelize", cat: "ORM", level: 78 },
    { icon: "🐙", name: "Git / GitHub", cat: "Version Control", level: 85 },
  ],

  experience: [
    {
      date: "Aug 2025 – April 2026",
      role: "Software Developer",
      company: "eSparkBiz Technologies Pvt. Ltd.",
      bullets: [
        "Built TheAslShop, an accessibility-focused e-learning platform for the deaf community using ReactJS, Redux, NodeJS, Express, and PostgreSQL.",
        "Developed Brightmont, a TeachWorks-style scheduling platform for managing tutors, students, and appointments using React, Node.js, PostgreSQL, and Sequelize.",
        "Designed and implemented RESTful APIs, integrated frontend components with backend services, and ensured performance optimisation.",
      ],
    },
    {
      date: "Jan 2025 – Aug 2025",
      role: "Software Developer Intern",
      company: "eSparkBiz Technologies Pvt. Ltd.",
      bullets: [
        "Built Trendify, an Instagram-inspired social media platform with posts, likes, follows, and real-time interactions using the MERN stack.",
        "Developed a Twitter Clone with tweets, retweets, hashtags, and user timelines using MERN stack.",
        "Contributed to HRMS — a team-built HR system covering employee records, attendance, leave management, and payroll with REST API backend and React dashboard.",
      ],
    },
    {
      date: "May 2024 – Jun 2024",
      role: "Node.js Intern",
      company: "Toshal Infotech Pvt. Ltd.",
      bullets: [
        "Built a real-time one-to-one chat application using NodeJS, ReactJS, Express, MongoDB, and Socket.io with user registration, chat rooms, and notifications.",
        "Developed a JWT Authentication System with token-based auth, password hashing, and middleware validation.",
        "Built a Weather Application with real-time data and 5-day forecast via third-party API.",
      ],
    },
  ],

  projects: [
    {
      icon: "🤟",
      bg: "#e8f0ec",
      name: "TheAslShop",
      company: "eSparkBiz Technologies",
      desc: "Accessibility-focused e-learning platform for the deaf community with structured video lessons, quizzes, and progress tracking.",
      tags: [
        { label: "React", cls: "tag-rose" },
        { label: "Redux", cls: "tag-sage" },
        { label: "PostgreSQL", cls: "tag-blush" },
      ],
      link: "https://stage.theaslshop.com",
    },
    {
      icon: "📅",
      bg: "#f9e8e8",
      name: "Brightmont",
      company: "eSparkBiz Technologies",
      desc: "Full-featured TeachWorks-style scheduling system — appointment booking, tutor and staff management, and reporting for educational orgs.",
      tags: [
        { label: "React", cls: "tag-rose" },
        { label: "Sequelize", cls: "tag-blush" },
        { label: "Node.js", cls: "tag-sage" },
      ],
    },
    {
      icon: "📸",
      bg: "#fdf3f0",
      name: "Trendify",
      company: "eSparkBiz — Internship",
      desc: "Instagram-inspired social platform with posts, likes, follows, real-time interactions, and stories using the MERN stack.",
      tags: [
        { label: "MERN", cls: "tag-blush" },
        { label: "Socket.io", cls: "tag-rose" },
      ],
    },
    {
      icon: "🐦",
      bg: "#e8f0ec",
      name: "Twitter Clone",
      company: "eSparkBiz — Internship",
      desc: "Microblogging platform with tweets, retweets, hashtags, user timelines, and a follow system.",
      tags: [
        { label: "MERN", cls: "tag-sage" },
        { label: "EJS", cls: "tag-blush" },
      ],
    },
    {
      icon: "👥",
      bg: "#f9e8e8",
      name: "HRMS",
      company: "eSparkBiz — Internship · Group Project",
      desc: "Team-built HR system covering employee records, attendance, leave management, and payroll with REST API backend and React dashboard.",
      tags: [
        { label: "MERN", cls: "tag-rose" },
        { label: "REST API", cls: "tag-sage" },
      ],
    },
    {
      icon: "💬",
      bg: "#fdf3f0",
      name: "Real-time Chat App",
      company: "Toshal Infotech — Internship",
      desc: "One-to-one chat application with user registration, chat rooms, and real-time notifications via Socket.io.",
      tags: [
        { label: "Node.js", cls: "tag-blush" },
        { label: "Socket.io", cls: "tag-rose" },
        { label: "MongoDB", cls: "tag-sage" },
      ],
    },
  ],

  education: {
    degree: "B.Tech in Information Technology",
    school: "A.D. Patel Institute of Technology",
    years: "2021 – 2025",
    cgpa: "7.86",
  },
};
