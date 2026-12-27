const publicUrl = (process.env.PUBLIC_URL || "").replace(/\/+$/, "");

export const Bio = {
  name: "Harishna K",
  roles: ["Frontend Developer", "MERN Stack Developer", "React.js Specialist"],
  description:
    "Web developer experienced in building responsive websites and interactive interfaces with React.js, JavaScript, HTML, and CSS. Skilled in reusable components, REST API integration, CMS-driven content, website redesign, and third-party integrations, with working knowledge of Node.js, Express.js, and MongoDB.",
  resume: `${publicUrl}/HARISHNA_CV.pdf`,
  github: "https://github.com/Harishna-K",
  LinkedIn: "https://www.linkedin.com/in/harishna-kathirvel-2955142b6/",
  email: "harishna.gkc@gmail.com",
  phone: "6382628989",
  location: "Chennai",
};

export const skills = [
  {
    title: "Frontend",
    skills: ["React.js", "JavaScript (ES6+)", "HTML5", "CSS3"],
  },
  {
    title: "Backend",
    skills: ["Node.js", "Express.js"],
  },
  {
    title: "Database",
    skills: ["MongoDB"],
  },
  {
    title: "UI & Styling",
    skills: ["Tailwind CSS", "Material UI", "Bootstrap", "Responsive Web Design"],
  },
  {
    title: "State Management",
    skills: ["React Context API"],
  },
  {
    title: "APIs & Testing",
    skills: ["REST APIs", "CRUD Operations", "Postman"],
  },
  {
    title: "CMS & Integrations",
    skills: ["WordPress", "Sanity.io", "Zoho SalesIQ", "PHP Form Integration"],
  },
  {
    title: "Tools",
    skills: ["Git", "GitHub", "VS Code"],
  },
];

export const experiences = [
  {
    role: "Web Developer",
    company: "Nevas Technologies Pvt. Ltd.",
    date: "Apr 2026 - Present | Chennai",
    highlights: [
      "Built the nevas.ai website from scratch using React.js.",
      "Integrated Sanity.io for blog functionality and website content management.",
      "Added Zoho SalesIQ chat support to nevas.ai.",
      "Redesigned and maintained nevastech.com, including WordPress blog publishing.",
      "Implemented PHP-based form integration for website submissions.",
    ],
    skills: ["React.js", "Sanity.io", "WordPress", "Zoho SalesIQ", "PHP"],
  },
  {
    role: "Software Trainee - React.js",
    company: "Sightspectrum Technology Solutions Pvt. Ltd.",
    date: "Oct 2023 - Mar 2024 | Chennai",
    highlights: [
      "Completed intermediate React.js training focused on frontend development.",
      "Practised building responsive user interfaces with React.js, JavaScript, HTML, and CSS.",
      "Applied reusable component concepts, UI structuring, and responsive layout techniques.",
    ],
    skills: ["React.js", "JavaScript", "HTML", "CSS"],
  },
];

export const education = [
  {
    school: "Alagappa University, Distance Education",
    degree: "Master of Computer Applications (MCA)",
    date: "2024 - 2026",
    grade: "78.15%",
  },
  {
    school: "Sengunthar Arts & Science College",
    degree: "Bachelor of Computer Applications (BCA)",
    date: "2020 - 2023",
    grade: "80.27%",
  },
];

export const projects = [
  {
    title: "Tour & Travel Website",
    date: "Jul 2024",
    description:
      "A responsive travel agency website showcasing destinations and travel services.",
    image:
      "https://github.com/Harishna-K/TravelWebsite/blob/main/images/demo-screenshot.png?raw=true",
    tags: ["HTML", "CSS", "JavaScript"],
    category: "Frontend Web Project",
    github: "https://github.com/Harishna-K/TravelWebsite",
    webapp: "https://harishna-k.github.io/TravelWebsite/",
  },
  {
    title: "Eduford University Website",
    date: "Dec 2023 - Feb 2024",
    description:
      "A university website concept featuring course information and a responsive layout.",
    image: "/assets/Eduford.png",
    tags: ["HTML", "CSS", "JavaScript"],
    category: "Frontend Web Project",
    github: "https://github.com/Harishna-K/Eduford_website",
    webapp: "https://harishna-k.github.io/Eduford_website/",
  },
  {
    title: "Analog Clock",
    date: "Jun 2024",
    description:
      "An animated analog clock built with web technologies.",
    image:
      "https://github.com/Harishna-K/clockproject/blob/main/clock_preview.png?raw=true",
    tags: ["HTML", "CSS", "JavaScript"],
    category: "Frontend Web Project",
    github: "https://github.com/Harishna-K/clockproject",
    webapp: "https://harishna-k.github.io/clockproject/",
  },
];
