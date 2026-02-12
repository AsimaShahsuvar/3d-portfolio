import {
  mobile,
  // backend,
  creator,
  web,
  javascript,
  typescript,
  html,
  css,
  reactjs,
  redux,
  tailwind,
  nodejs,
  mongodb,
  git,
  figma,
  docker,
  carrent,
  jobit,
  tripguide,
  threejs,
} from "../assets";

export const navLinks = [
  {
    id: "about",
    title: "About",
  },
  {
    id: "work",
    title: "Work",
  },
  {
    id: "contact",
    title: "Contact",
  },
];

const services = [
  {
    title: "Frontend Developer",
    icon: web,
  },
  {
    title: "React / Vue Developer",
    icon: mobile,
  },
  {
    title: "UI Implementation",
    icon: creator,
  },
];

const technologies = [
  {
    name: "HTML 5",
    icon: html,
  },
  {
    name: "CSS 3",
    icon: css,
  },
  {
    name: "JavaScript",
    icon: javascript,
  },
  {
    name: "TypeScript",
    icon: typescript,
  },
  {
    name: "React JS",
    icon: reactjs,
  },
  {
    name: "Redux Toolkit",
    icon: redux,
  },
  {
    name: "Tailwind CSS",
    icon: tailwind,
  },
  {
    name: "Node JS",
    icon: nodejs,
  },
  {
    name: "MongoDB",
    icon: mongodb,
  },
  {
    name: "Three JS",
    icon: threejs,
  },
  {
    name: "git",
    icon: git,
  },
  {
    name: "figma",
    icon: figma,
  },
  {
    name: "docker",
    icon: docker,
  },
];

const experiences = [
  {
    title: "Frontend Developer",
    company_name: "Personal & Freelance Projects",
    icon: web,
    iconBg: "#383E56",
    date: "2023 - Present",
    points: [
      "Built responsive single-page applications using React.js and Vue.js.",
      "Integrated REST APIs with proper loading, error handling and state management.",
      "Developed reusable UI components using Tailwind CSS, SCSS and Bootstrap.",
      "Used TypeScript for type-safe component architecture.",
      "Managed version control with GitHub using branching and pull request workflow.",
    ],
  },
  {
    title: "IT Help Desk Specialist",
    company_name: "Professional Experience",
    icon: creator,
    iconBg: "#E6DEDD",
    date: "2019 - Present",
    points: [
      "Provided technical support and troubleshooting for software and system issues.",
      "Analyzed and resolved infrastructure and user-level IT problems.",
      "Improved system stability and reduced recurring technical issues.",
      "Worked directly with users to deliver efficient technical solutions.",
    ],
  },
  {
    title: "3D Portfolio & Interactive Web Project",
    company_name: "Interview Project",
    icon: mobile,
    iconBg: "#383E56",
    date: "2025",
    points: [
      "Developed an interactive 3D portfolio using React, Vite and Three.js.",
      "Implemented React Three Fiber lighting and GLTF model optimization.",
      "Built modular component-based architecture with responsive layout.",
      "Optimized performance and improved 3D lighting and materials.",
    ],
  },
];




const projects = [
  {
    name: "Car Rent",
    description:
      "Web-based platform that allows users to search, book, and manage car rentals from various providers, providing a convenient and efficient solution for transportation needs.",
    tags: [
      {
        name: "react",
        color: "blue-text-gradient",
      },
      {
        name: "mongodb",
        color: "green-text-gradient",
      },
      {
        name: "tailwind",
        color: "pink-text-gradient",
      },
    ],
    image: carrent,
    source_code_link: "https://github.com/",
  },
  {
    name: "Job IT",
    description:
      "Web application that enables users to search for job openings, view estimated salary ranges for positions, and locate available jobs based on their current location.",
    tags: [
      {
        name: "react",
        color: "blue-text-gradient",
      },
      {
        name: "restapi",
        color: "green-text-gradient",
      },
      {
        name: "scss",
        color: "pink-text-gradient",
      },
    ],
    image: jobit,
    source_code_link: "https://github.com/",
  },
  {
    name: "Trip Guide",
    description:
      "A comprehensive travel booking platform that allows users to book flights, hotels, and rental cars, and offers curated recommendations for popular destinations.",
    tags: [
      {
        name: "nextjs",
        color: "blue-text-gradient",
      },
      {
        name: "supabase",
        color: "green-text-gradient",
      },
      {
        name: "css",
        color: "pink-text-gradient",
      },
    ],
    image: tripguide,
    source_code_link: "https://github.com/",
  },
];

export { services, technologies, experiences, projects };
