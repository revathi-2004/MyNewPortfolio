// Skills Section Logo's
import htmlLogo from './assets/tech_logo/html.png';
import cssLogo from './assets/tech_logo/css.png';
import tailwindcssLogo from './assets/tech_logo/tailwindcss.png';
import javascriptLogo from './assets/tech_logo/javascript.png';
import reactjsLogo from './assets/tech_logo/reactjs.png';
import springbootLogo from './assets/tech_logo/springboot.png';
import mysqlLogo from './assets/tech_logo/mysql.png';
import javaLogo from './assets/tech_logo/java.png';
import gitLogo from './assets/tech_logo/git.png';
import githubLogo from './assets/tech_logo/github.png';
import vscodeLogo from './assets/tech_logo/vscode.png';
import postmanLogo from './assets/tech_logo/postman.png';
import intellijLogo from './assets/tech_logo/intellij-idea.png'
import eclipseLogo from './assets/tech_logo/eclipse-idea.png'
import teccitylabLogo from './assets/company_logo/teccitylab_logo.png';

// Education Section Logo's
import tecLogo from './assets/education_logo/tec_logo.png';


// Project Section Logo's
import ecommerceLogo from './assets/work_logo/ecommerce.png';
import fullstackLogo from './assets/work_logo/fullstack.png';
import registerLogo from './assets/work_logo/register.png';

export const SkillsInfo = [
  {
    title: 'Frontend',
    skills: [
      { name: 'HTML', logo: htmlLogo },
      { name: 'CSS', logo: cssLogo },
      { name: 'tailwindcss', logo: tailwindcssLogo },
      { name: 'JavaScript', logo: javascriptLogo },
      { name: 'React JS', logo: reactjsLogo },
    ],
  },
  {
    title: 'Backend',
    skills: [
      { name: 'Springboot', logo: springbootLogo },
      { name: 'MySQL', logo: mysqlLogo },
    ],
  },
  {
    title: 'Languages',
    skills: [
      { name: 'Java', logo: javaLogo },
      { name: 'JavaScript', logo: javascriptLogo },
    ],
  },
  {
    title: 'Tools',
    skills: [
      { name: 'Git', logo: gitLogo },
      { name: 'GitHub', logo: githubLogo },
      { name: 'VS Code', logo: vscodeLogo },
      { name: 'Postman', logo: postmanLogo },
      { name: 'IntelliJ IDEA', logo:intellijLogo  },
      { name: 'Eclipse ', logo: eclipseLogo },
    ],
  },
];

  export const experiences = [
    {
      id: 0,
      img: teccitylabLogo,
      role: "Intern(software Testing)",
      company: "Teccity Lab pvt Ltd",
      date: "Jan 2024 - Jan 2025",
      desc: "Worked on Software testing and quality assurance task. Assisted in identifying bugs, documenting issues, and ensuring web applications were functioning as expected.",
      skills: [
        "Manual Testing",
        "Bug Tracking",
        "QA Documentation",
        "Besic SQL",
        "Team Collaboration"
      ],
    },
   
  ];
  
  export const education = [
    {
      id: 0,
      img: tecLogo,
      school: "Thirumalai Engineering College",
      date: "Sept 2021 -  May 2025",
      grade: "8.3 CGPA",
      desc: "I have completed my Bachelor of Technology (B.Tech) in Information Technology at Thirumalai Engineering College. My coursework included Data Structures, Algorithms, Object-Oriented Programming, Database Management Systems, Web Development, and Software Engineering. I also participated in technical workshops and events that enhanced my programming and problem-solving skills.",
      degree: "Bachelor of Technology - Information Technology (B.Tech IT)",
    },
    {
  id: 1,
  // img: schoolLogo, // optional: replace with the path to a school logo image
  school: "Government Girls Higher Secondary School",
  date: "June 2018 – March 2019",
  grade: "75% (SSLC)",   // change percentage if different
  desc: "Completed my Secondary School Leaving Certificate (SSLC) with strong performance in Mathematics and Science, which built a solid foundation for higher studies in engineering.",
  degree: "SSLC – 10th Standard"
},
    {
  id: 3,
  school: "Government Girls Higher Secondary School",
  date: "June 2020 – May 2021", // adjust the dates for your 12th
  grade: "86% (HSC)",   // replace with your actual percentage if different
  desc: "Completed my Higher Secondary Certificate (HSC) with a focus on Science/Mathematics, gaining a strong foundation for college and technical studies.",
  degree: "HSC – 12th Standard"
},
   
  ];
  
  export const projects = [
    {
  id: 0,
  title: "Responsive Ecommerce Website",
  description:
    "A fully responsive multipage Ecommerce website built using HTML, CSS, and JavaScript. Designed for beginners to learn web design fundamentals, modern CSS techniques (Flexbox, CSS Grid), and advanced responsive layouts using media queries. Includes Home, Shop, Single Product, Blog, About, Contact, and Shopping Cart pages.",
  image: ecommerceLogo, // replace with your project image/logo path
  tags: ["HTML", "CSS", "JavaScript", "Responsive Design", "Flexbox", "CSS Grid"],
  github: "https://github.com/revathi-2004/E-commerce-website", // replace with your repo link
  
},
    {
  id: 1,
  title: "Retail Billing Software (POS System)",
  description:
    "A complete Retail Billing Software built using React.js (frontend), Spring Boot (backend), and MySQL database. Features role-based login, product & category management (CRUD), shopping cart, and secure billing functionality. This project demonstrates full-stack development skills with a focus on real-world retail management solutions.",
  image: fullstackLogo, // replace with your project image/logo path
  tags: ["React.js", "Spring Boot", "MySQL", "Full Stack", "CRUD", "POS System"],
    },
    {
  id: 2,
  title: "User Registration System",
  description:
    "A complete User Registration system that allows users to sign up and manage their accounts. Built using HTML, CSS, and JavaScript for the frontend, and Java (Servlet/Spring Boot) with MySQL for the backend. API testing and requests were done using Postman. This project demonstrates full-stack development skills and backend API integration.",
  image: registerLogo, // replace with your project image/logo path
  tags: ["HTML", "CSS", "JavaScript", "Java", "MySQL", "Postman", "Full Stack", "CRUD"],
 
},
  
  ];  