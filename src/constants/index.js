
import {
  logo,
  backend,
  creator,
  mobile,
  web,
  github,
  menu,
  close,
  css,
  gearXpert,
  project2,
  project3,
  mysql,
  express,
  aws,
  mui,
  
  gsap,
  framer,
  figma,
  git,
  html,
  javascript,
  mongodb,
  nodejs,
  reactjs,
  redux,
  tailwind,
  threejs,
  firstTestimonial,
  secondTestimonial,
  thirdTestimonial,
} from '../assets'


// Import Tekisky separately
import tekisky from "../assets/company/tekisky.png";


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
    title: "Web Developer",
    icon: web,
  },
  {
    title: "Backend Developer",
    icon: backend,
  },
  {
    title: "Application Security",
    icon: mobile,
  },
  {
    title: "AI/ML Developer",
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
    name: "React JS",
    icon: reactjs,
  },
  {
    name: "gsap",
    icon: gsap,
  },
  {
    name: "framer",
    icon: framer,
  },

 
  {
    name: "Three JS",
    icon: threejs,
  },
  {
    name: "figma",
    icon: figma,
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
    name: "Express Js",
    icon: express,
  },
  {
    name: "MongoDB",
    icon: mongodb,
  },
  {
    name: "MySql",
    icon: mysql,
  },

  {
    name: "git",
    icon: git,
  },
 

];

const experiences = [
  {
    title: "Web Developer",
    company_name: "Gifty Solutions",
    icon: tekisky,
    iconBg: "#383E56",
    date: "2021 - present",
    points: [
      "Designed and developed user-friendly interfaces and dynamic website layouts using modern front-end technologies like HTML, CSS, and JavaScript.",
      "Integrated React.js into projects, creating responsive, high performance web applications and improving user engagement.",
      "Participated in agile processes, including sprint planning and backlog grooming, ensuring project deadlines were met and client goals achieved.",
      "Built proof-of-concept models with Scikit-learn, applying machine learning techniques to analyze trends and automate decision making.",
      "Ensured inclusivity by implementing mobile responsiveness strategies and adhering to WCAG accessibility standards.",
      "Optimized codebases, enhanced load times, and implemented caching mechanisms for scalable, user-retentive applications.",
      "Conducted comprehensive testing using Jest and Cypress to identify and fix bugs, maintaining robust CI/CD pipelines.",
      "Mentored junior developers and led training on coding best practices, React.js, and emerging front-end technologies.",
      "Worked directly with clients to gather requirements, provide technical insights, and deliver solutions that improved client satisfaction by 20%.",
      "Leveraged tools like Next.js, TailwindCSS, and TypeScript to drive efficiency and innovation in project workflows."

    ],
  },
];

const testimonials = [
  {
    testimonial:
      "I thought it was impossible to make a website as beautiful as our product, but Layeeq proved me wrong.",
    name: "MD Mustaqeem",
    designation: "Ecommerce",
    company: "QuickMart",
    image: firstTestimonial,
  },
  {
    testimonial:
      "I've never met a web developer who truly cares about their clients' success like Layeeq does.",
    name: "Abdul Raheman",
    designation: "Ecommerce Business",
    company: "justbuyz",
    image: secondTestimonial,
  },
  {
    testimonial:
      "After Layeeq optimized our website, our traffic increased by 50%. We can't thank them enough!",
    name: "James Wang",
    designation: "CTO",
    company: "456 Enterprises",
    image: thirdTestimonial,
  },
];

const projects = [
  {
    name: "Coffee Shop Website",
    description:
      "Coffee Shop is a modern coffee shop website offering a warm, cozy experience. Users can explore menus, order online, learn about blends, and enjoy the perfect brew crafted with passion and care.",
    tags: [
      {
        name: "HTML",
        color: "orange-text-gradient",
      },
      {
        name: "CSS",
        color: "blue-text-gradient",
      },
      {
        name: "JavaScript",
        color: "yellow-text-gradient",
      },
 
    ],
    image: "https://layeeq07.github.io/layeeq-profile/images/Coffee.png",
    source_code_link: "https://github.com/",
  },
  {
    name: "Pizza Slider",
    description:
      "Pizza Slider is an interactive website featuring a smooth slider animation that lets users explore delicious pizza varieties with vibrant visuals, sleek transitions, and an appetizing modern design.",
    tags: [
      {
        name: "HTML",
        color: "orange-text-gradient",
      },
      {
        name: "CSS",
        color: "blue-text-gradient",
      },
      {
        name: "JavaScript",
        color: "yellow-text-gradient",
      },
    ],
    image: "https://layeeq07.github.io/layeeq-profile/images/Pizza.png",
    source_code_link: "https://github.com/",
  },
  {
    name: "Furni Shop",
    description:
      "Furni Shop is a stylish furniture website showcasing elegant, modern designs. Users can browse collections with smooth visuals, explore details, and find perfect pieces to elevate any living space.",
    tags: [
      {
        name: "HTML",
        color: "orange-text-gradient",
      },
      {
        name: "CSS",
        color: "blue-text-gradient",
      },
      {
        name: "JavaScript",
        color: "yellow-text-gradient",
      },
      // {
      //   name: "mongodb",
      //   color: "green-text-gradient",
      // },
    ],
    image: "https://layeeq07.github.io/layeeq-profile/images/Furni.png",
    source_code_link: "https://github.com/",
  },
  {
    name: "She's Corner",
    description:
      "She’s Corner is a vibrant women’s shopping website offering stylish scarves, hijabs, hairbands, bangles, and accessories. It blends fashion and elegance, helping women express their style effortlessly.",
    tags: [
      {
        name: "HTML",
        color: "orange-text-gradient",
      },
      {
        name: "CSS",
        color: "blue-text-gradient",
      },
      {
        name: "JavaScript",
        color: "yellow-text-gradient",
      },
    ],
    image: "https://layeeq07.github.io/layeeq-profile/images/shescorner.jpeg",
    source_code_link: "https://github.com/",
  },
  {
    name: "QSalon",
    description:
      "QSalon is a modern salon website designed for effortless booking and premium care. It showcases services, stylists, and pricing, offering a smooth, elegant experience that reflects beauty and professionalism.",
    tags: [
      {
        name: "HTML",
        color: "orange-text-gradient",
      },
      {
        name: "TailWind",
        color: "teal-text-gradient",
      },
      {
        name: "React.js",
        color: "cyan-text-gradient",
      },
      {
        name: "mongodb",
        color: "green-text-gradient",
      },
    ],
    image: "https://layeeq07.github.io/layeeq-profile/images/qsalon.jpeg",
    source_code_link: "https://github.com/",
  },
  {
    name: "CYBRT",
    description:
      "CYBRT is a cutting-edge cybersecurity website focused on digital safety and awareness. It highlights advanced protection solutions, online threat prevention, and expert insights to keep users secure and informed.",
      tags: [
        {
          name: "HTML",
          color: "orange-text-gradient",
        },
        {
          name: "CSS",
          color: "blue-text-gradient",
        },
        {
          name: "JavaScript",
          color: "yellow-text-gradient",
        },
        {
          name: "WordPress",
          color: "red-text-gradient",
        }
      ],
    image: "https://layeeq07.github.io/layeeq-profile/images/cybrt.jpeg",
    source_code_link: "https://github.com/",
  },
  
];

export { services, technologies, experiences, testimonials, projects };
