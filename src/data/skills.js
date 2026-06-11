export const skillCategories = [
  {
    id: "programming",
    name: "Programming",
    color: "#60A5FA",
    icon: "code",
    skills: [
      { name: "Python", level: 90 },
      { name: "SQL", level: 85 },
      { name: "Java", level: 75 },
      { name: "HTML", level: 88 },
      { name: "CSS", level: 85 },
      { name: "JavaScript", level: 80 },
    ],
  },
  {
    id: "data",
    name: "Data Analytics",
    color: "#A78BFA",
    icon: "bar-chart",
    skills: [
      { name: "Power BI", level: 92 },
      { name: "Excel", level: 88 },
      { name: "Data Visualization", level: 90 },
      { name: "Dashboard Development", level: 91 },
      { name: "Data Cleaning", level: 87 },
    ],
  },
  {
    id: "ai",
    name: "AI & Machine Learning",
    color: "#34D399",
    icon: "brain",
    skills: [
      { name: "Machine Learning", level: 85 },
      { name: "Sentiment Analysis", level: 88 },
      { name: "Generative AI", level: 90 },
      { name: "Prompt Engineering", level: 92 },
    ],
  },
  {
    id: "networking",
    name: "Networking",
    color: "#F472B6",
    icon: "network",
    skills: [
      { name: "IP Addressing", level: 88 },
      { name: "Subnetting", level: 85 },
      { name: "Routing & Switching", level: 82 },
      { name: "VLAN & Firewall", level: 80 },
      { name: "TCP/IP & OSI", level: 86 },
      { name: "Troubleshooting", level: 90 },
    ],
  },
  {
    id: "tools",
    name: "Tools",
    color: "#FBBF24",
    icon: "wrench",
    skills: [
      { name: "Git", level: 85 },
      { name: "GitHub", level: 88 },
      { name: "ServiceNow", level: 78 },
      { name: "VS Code", level: 95 },
    ],
  },
];

export const constellationNodes = skillCategories.flatMap((cat, catIndex) =>
  cat.skills.map((skill, skillIndex) => ({
    ...skill,
    category: cat.name,
    color: cat.color,
    angle: (catIndex * 72 + skillIndex * (360 / cat.skills.length)) % 360,
    orbit: 80 + catIndex * 35,
  }))
);
