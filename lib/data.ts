// All site content lives here. Edit this file to update the portfolio.

export const profile = {
  name: "Karthik M",
  role: "AI & Data Science Student",
  roles: [
    "AI & Data Science Student",
    "Generative AI Enthusiast",
    "Deep Learning & Machine Learning",
  ],
  tagline:
    "Final-year B.Tech student interested in Generative AI, Deep Learning and Machine Learning, and in building practical AI applications.",
  status: "Final-year B.Tech · Class of 2027",
  location: "Madurai, Tamil Nadu, India",
  email: "karthik230606@gmail.com",
  github: "https://github.com/karthii2205",
  linkedin: "https://www.linkedin.com/in/karthik-m-24832b3b9",
  resumeUrl: "/Karthik_M_Resume.pdf",
};

export const navLinks = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Education", href: "#education" },
  { label: "Certifications", href: "#certifications" },
  { label: "Contact", href: "#contact" },
];

export const about = {
  headline:
    "I'm a final-year B.Tech Artificial Intelligence and Data Science student who likes turning AI ideas into practical applications.",
  paragraphs: [
    "I study at Mepco Schlenk Engineering College, Sivakasi, and have a foundation in machine learning, data analysis and programming. My main interests are Generative AI, Deep Learning and Machine Learning.",
    "My projects range from camera-based exam monitoring and a campus chatbot to retail sales analysis and text-to-sprite animation with diffusion models. I enjoy applying analytical problem solving to real-world challenges, and I'm eager to bring new ideas to an industry team.",
  ],
  facts: [
    { label: "Degree", value: "B.Tech, AI & Data Science" },
    { label: "College", value: "Mepco Schlenk Engineering College" },
    { label: "Duration", value: "2023 – 2027" },
    { label: "Based in", value: "Madurai, Tamil Nadu" },
  ],
};

export const skillGroups = [
  { title: "Programming languages", skills: ["Python", "C", "C++", "Java"] },
  { title: "Artificial intelligence", skills: ["Machine Learning"] },
];

export const interests = [
  {
    icon: "sparkles",
    title: "Generative AI",
    description: "Models that create new content, such as turning a text prompt into animation frames.",
  },
  {
    icon: "layers",
    title: "Deep Learning",
    description: "Neural network architectures such as Transformers and U-Nets.",
  },
  {
    icon: "brain",
    title: "Machine Learning",
    description: "Learning patterns from data to build intelligent, data-driven solutions.",
  },
] as const;

export const projectCategories = [
  "Generative AI",
  "Computer Vision",
  "Web App",
  "Data Analysis",
] as const;
export type ProjectCategory = (typeof projectCategories)[number];

export type Project = {
  id: string;
  name: string;
  description: string;
  features: string[];
  tags: string[];
  category: ProjectCategory;
  icon: "scan" | "chat" | "chart" | "film";
  /** Paste the repository URL here. While empty, the site shows "Repo link coming soon". */
  repo: string;
  /** Only set this if a live demo really exists. */
  live?: string;
};

export const projects: Project[] = [
  {
    id: "malpractice-detection",
    name: "Malpractice Detection System",
    description:
      "A camera-based monitoring system that uses image processing to detect suspicious activity in examination halls.",
    features: [
      "Camera-based monitoring of the exam hall",
      "Image processing to detect suspicious activity",
      "Real-time alerts",
      "Supports fair examination practices",
    ],
    tags: ["Image Processing", "Computer Vision"],
    category: "Computer Vision",
    icon: "scan",
    repo: "",
  },
  {
    id: "student-assistant-chatbot",
    name: "Student Assistant Chatbot",
    description:
      "An interactive web-based chatbot that gives instant responses to academic and campus-related queries.",
    features: [
      "Interactive web interface",
      "Instant responses",
      "Covers academic and campus queries",
      "Designed to improve accessibility and student experience",
    ],
    tags: ["Web Application", "Chatbot"],
    category: "Web App",
    icon: "chat",
    repo: "",
  },
  {
    id: "supermarket-sales-analysis",
    name: "Supermarket Sales Analysis",
    description:
      "An analysis of retail sales data to uncover purchasing trends and understand business performance.",
    features: [
      "Retail sales data analysis",
      "Purchasing trend identification",
      "Insights on product placement",
      "View of business performance",
    ],
    tags: ["Data Analysis", "Retail Analytics"],
    category: "Data Analysis",
    icon: "chart",
    repo: "",
  },
  {
    id: "text-to-sprite",
    name: "AI-Based Text-to-Sprite Animation Generation Using Diffusion Models",
    description:
      "A Generative AI application that converts text prompts into 2D pixel-art animations.",
    features: [
      "Text prompt to 2D pixel-art animation",
      "Transformer-based text encoding",
      "3D U-Net diffusion model generates the frames",
      "Streamlit interface to preview animations",
      "Export as GIFs and sprite sheets",
    ],
    tags: ["Diffusion Models", "3D U-Net", "Transformers", "Streamlit"],
    category: "Generative AI",
    icon: "film",
    repo: "",
  },
];

export const education = [
  {
    degree: "B.Tech – Artificial Intelligence and Data Science",
    institution: "Mepco Schlenk Engineering College, Sivakasi",
    period: "2023 – 2027",
    score: "CGPA: 6.67",
  },
  {
    degree: "Higher Secondary Certificate (HSC)",
    institution: "SBOA Matriculation Higher Secondary School, Madurai",
    period: "2022 – 2023",
    score: "Percentage: 87.3%",
  },
];

export const certifications = [
  "English for Technical Professionals",
  "Intro to Industry 4.0 & Industrial IoT",
  "Intro to Large Language Models",
  "Design & Implementation of HCI",
];

export const softSkills = [
  "Project Management",
  "Effective Communication",
  "Adaptability",
  "Critical Thinking",
  "Time Management",
  "Leadership",
];

export const languages = ["English", "Tamil"];
