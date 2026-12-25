import type { Project, ProjectCategory } from "./types";

export const categoryLabels: Record<ProjectCategory, string> = {
  frontend: "Frontend",
  backend: "Backend",
  fullstack: "Full Stack",
};

const GITHUB = "https://github.com/Hoor-almashhour";

/**
 * Projects, newest first. Sources: the previous portfolio
 * (hooralmashhour-portfolio.vercel.app), each repository's code and
 * package.json, and the live deployments. Every link below was checked.
 *
 * `featured: true` puts a project in the Featured Projects section (Om Tameem
 * and the four highlighted on the GitHub profile README). Every project also appears
 * in All Projects.
 */
export const projects: Project[] = [
  {
    slug: "omtameem",
    name: "Om Tameem",
    description:
      "Arabic (RTL) library of audio lessons, Q&A and books for Dr. Azza Mohamed Rashad, rebuilt from WordPress with Next.js and Payload CMS.",
    longDescription:
      "A full rebuild of omtameem.com, moved from WordPress to Next.js with its content preserved. Visitors listen to lessons, read books in the browser and search the whole library, while editors manage everything from an Arabic control panel.",
    features: [
      "1,800+ audio lessons with a player that keeps playing between pages",
      "In-browser book reader, with downloads",
      "Nearly 1,500 questions and answers organised by topic, with site-wide search",
      "Arabic control panel built on Payload CMS, with drafts",
      "Content migrated from WordPress to PostgreSQL",
    ],
    category: "fullstack",
    tech: ["Next.js 16", "React 19", "TypeScript", "Tailwind CSS v4", "Payload CMS", "PostgreSQL"],
    featured: true,
    image: "/projects/omtameem.webp",
    screenshot: "/projects/omtameem-full.webp",
    // No `github`: the repository is private.
    live: "https://omtameem.vercel.app",
    date: "2026-12",
    kind: "Client website",
  },
  {
    slug: "angolo-della-pizza",
    name: "Angolo Della Pizza",
    description:
      "Bilingual digital menu website for an Italian restaurant in Burgkunstadt, Germany — Arabic (RTL) and German, with cinematic animations and an admin CMS.",
    longDescription:
      "A premium website and digital menu for Angolo Della Pizza, an Italian restaurant in Burgkunstadt, Germany. Visitors browse the menu by category — appetizers, pasta, pizza, salads, desserts and drinks — in Arabic (right-to-left) or German. The site pairs a dark, image-led design with cinematic motion and smooth scrolling, and ships with a cart and a protected admin area, so the menu can be managed without touching code.",
    features: [
      "Arabic (RTL) and German (LTR) versions with localized routes",
      "Menu organised by category with a mobile-first bottom navigation",
      "Shopping cart drawer for building an order",
      "Cinematic animations with Framer Motion and smooth scrolling with Lenis",
      "Login-protected admin dashboard for managing menu items, backed by Supabase",
    ],
    category: "fullstack",
    tech: ["Next.js 16", "React", "TypeScript", "Tailwind CSS v4", "Framer Motion", "Lenis", "next-intl", "Supabase"],
    featured: true,
    image: "/projects/angolo-della-pizza.webp",
    screenshot: "/projects/angolo-della-pizza-full.webp",
    github: `${GITHUB}/angolodella-pizza`,
    live: "https://angolodella-pizza.vercel.app",
    date: "2026-05",
    kind: "Client website",
  },
  {
    slug: "ramahamou-blogspot",
    name: "Rama Hamou Blogspot",
    description:
      "Modern blogging platform built with Next.js and TypeScript, using Supabase for the database, authentication and dynamic post fetching.",
    longDescription:
      "Rama Blogspot is a modern blogging platform built with Next.js and TypeScript. It uses Supabase for database management, user authentication, and dynamic fetching of posts. The platform features a responsive design with Tailwind CSS, allowing users to browse articles, filter by categories or tags, and view post details seamlessly. The project demonstrates the integration of a frontend framework with a backend service for a smooth full-stack experience, emphasizing performance, scalability, and maintainability.",
    features: [
      "Browse articles and filter them by category or tag",
      "Post detail pages rendered from Markdown",
      "Rich-text editing with Tiptap and a Markdown editor for writing posts",
      "Supabase database and authentication",
      "Next.js API routes for posts, the archive and search",
      "Responsive layout styled with Tailwind CSS",
    ],
    category: "fullstack",
    tech: ["Next.js", "TypeScript", "Tailwind CSS", "Supabase", "Tiptap", "Markdown"],
    featured: true,
    image: "/projects/ramahamou-blogspot.webp",
    screenshot: "/projects/ramahamou-blogspot-full.webp",
    github: `${GITHUB}/ramahamou-blogspot`,
    live: "https://www.ramahamo.com",
    date: "2025-11-18",
    kind: "Client website",
  },
  {
    slug: "t2-accessories",
    name: "T2 Accessories",
    description:
      "Next.js e-commerce platform for car accessories, with Supabase for the database, authentication and API integration.",
    longDescription:
      "This project is a Next.js e-commerce platform for accessories — a car accessories shop for Jetour and other cars. It uses Supabase for database management, authentication, and API integration. It features responsive design with Tailwind CSS, TypeScript for type safety, and dynamic rendering of products.",
    features: [
      "Dynamic product catalogue rendered from the database",
      "Supabase database, authentication and API integration",
      "Login section with Supabase authentication",
      "Responsive storefront built with Tailwind CSS and Framer Motion",
      "Type-safe codebase written in TypeScript",
    ],
    category: "fullstack",
    tech: ["Next.js", "TypeScript", "Tailwind CSS", "Supabase", "Framer Motion"],
    featured: true,
    image: "/projects/t2-accessories.webp",
    screenshot: "/projects/t2-accessories-full.webp",
    github: `${GITHUB}/T2-Accessories`,
    live: "https://t2-accessories.vercel.app",
    date: "2025-10-10",
    kind: "Client website",
  },
  {
    slug: "fusion",
    name: "Fusion",
    description:
      "Multilingual platform that helps international students apply to Turkish and international universities — with university listings, study guides and a contact flow.",
    longDescription:
      "Fusion is an integrated platform for Fusion Educational Services, supporting international students applying to Turkish universities. It presents universities and study destinations, explains the steps to start studying, and covers Turkey's education system, private universities, scholarships, housing and living costs. Students can search for a specialty by degree, language and country, and send a request through a contact form that is delivered by email from a server-side API route.",
    features: [
      "English and Arabic versions with full RTL support (next-intl & i18next)",
      "University listings, sliders and a specialty search by degree, language and country",
      "In-depth study-in-Turkey guide: education system, scholarships, housing and costs",
      "Blog / news & articles section",
      "Contact form with international phone input, sent by email through a Next.js API route (Nodemailer)",
    ],
    category: "fullstack",
    tech: ["Next.js", "TypeScript", "Tailwind CSS", "next-intl", "i18next", "Framer Motion", "Swiper", "Nodemailer"],
    featured: true,
    image: "/projects/fusion.webp",
    screenshot: "/projects/fusion-full.webp",
    github: `${GITHUB}/Fusion`,
    live: "https://www.fusion-turk.com/en",
    date: "2025-10",
    kind: "Client website",
  },
  {
    slug: "online-courses",
    name: "Online Courses",
    description:
      "Next.js front-end for an e-learning platform, with Redux Toolkit managing courses, authentication, pagination and course details.",
    longDescription:
      "This project is a Next.js front-end for an e-learning platform with centralized state management (Redux/Redux Toolkit) to handle courses, user authentication, pagination, and displaying course details.",
    features: [
      "Centralized state management with Redux Toolkit",
      "Course listing with pagination",
      "Course detail pages",
      "User authentication flow",
      "Responsive UI with Tailwind CSS and TypeScript",
    ],
    category: "frontend",
    tech: ["Next.js", "TypeScript", "Redux Toolkit", "Tailwind CSS", "HTML5"],
    image: "/projects/online-courses.webp",
    github: `${GITHUB}/online-courses`,
    live: "https://online-courses-edu.vercel.app",
    date: "2025-03-15",
    kind: "Personal project",
  },
  {
    slug: "my-store-dashboard",
    name: "My Store Dashboard",
    description:
      "Secure, API-driven admin panel in React and TypeScript, with authentication and full product management.",
    longDescription:
      "My-Store-Dashboard is a secure, API-driven admin panel perfect for businesses needing user authentication (login, sign-up and logout), product management (add, edit and delete), and real-time updates via API. It is the TypeScript and Tailwind CSS version of the Dashboard project.",
    features: [
      "User authentication: login, sign-up and logout",
      "Product management: add, edit and delete",
      "Real-time updates via a REST API (Axios)",
      "Client-side routing with React Router and toast notifications",
      "Typed with TypeScript and styled with Tailwind CSS",
    ],
    category: "frontend",
    tech: ["React", "TypeScript", "Tailwind CSS", "React Router", "Axios", "REST API"],
    image: "/projects/my-store-dashboard.webp",
    github: `${GITHUB}/My-Store-Dashboard`,
    live: "https://storedashboard.vercel.app",
    date: "2025-03-15",
    kind: "Personal project",
  },
  {
    slug: "dashboard",
    name: "Dashboard",
    description:
      "API-driven admin panel built with React — user authentication and product management with real-time updates.",
    longDescription:
      "Dashboard is a secure, API-driven admin panel perfect for businesses needing user authentication (login, sign-up and logout), product management (add, edit and delete), and real-time updates via API. Built during the Vica Web Solutions front-end training.",
    features: [
      "User authentication: login, sign-up and logout",
      "Product management: add, edit and delete",
      "Real-time updates via a REST API (Axios)",
      "Client-side routing with React Router and React Hooks",
    ],
    category: "frontend",
    tech: ["React", "JavaScript", "React Router", "React Hooks", "Axios", "CSS3"],
    image: "/projects/dashboard.webp",
    github: `${GITHUB}/Dashboard`,
    live: "https://dashboard-six-zeta-71.vercel.app",
    date: "2025-03-15",
    kind: "Training project",
  },
  {
    slug: "blogs",
    name: "Blogs",
    description:
      "React blog platform with stories, interviews and expert insights, built with React Router and React Hooks.",
    longDescription:
      "Explore a wide range of stories, interviews, and expert insights on this blog platform. Dive into articles covering leadership, design, technology, and more, written by professionals and thought leaders. Stay updated on the latest trends and ideas by subscribing to the newsletter. Built during the Vica Web Solutions front-end training.",
    features: [
      "Articles on leadership, design, technology and more",
      "Multi-page navigation with React Router",
      "Newsletter subscription section",
      "Responsive layout",
    ],
    category: "frontend",
    tech: ["React", "JavaScript", "React Router", "React Hooks", "HTML5", "CSS3"],
    image: "/projects/blogs.webp",
    screenshot: "/projects/blogs-full.webp",
    github: `${GITHUB}/blogs`,
    live: "https://blogs-opal-seven.vercel.app",
    date: "2025-01-20",
    kind: "Training project",
  },
  {
    slug: "manage-posts",
    name: "Manage Posts",
    description:
      "CRUD posts application in vanilla JavaScript — create, read, update and delete posts through an API.",
    longDescription:
      "This is a CRUD Posts Application for creating, reading, updating, and deleting posts. It features a clean and responsive design, allowing users to manage posts effortlessly. Users can add new posts, view all posts in an organized layout, and edit or delete them with intuitive action buttons. Ideal for managing blogs, announcements, or any content efficiently. Built during the Vica Web Solutions front-end training.",
    features: [
      "Create, read, update and delete posts",
      "Data loaded and saved through a REST API",
      "Organized post list with edit and delete actions",
      "Clean, responsive design",
    ],
    category: "frontend",
    tech: ["JavaScript", "REST API", "HTML5", "CSS3"],
    image: "/projects/manage-posts.webp",
    screenshot: "/projects/manage-posts-full.webp",
    github: `${GITHUB}/Manage-Posts`,
    live: "https://manage-posts-chi.vercel.app",
    date: "2025-01-05",
    kind: "Training project",
  },
  {
    slug: "product-showcase",
    name: "Product Showcase",
    description:
      "E-commerce product showcase in vanilla JavaScript that displays products with their original and discounted prices.",
    longDescription:
      "A functional e-commerce product showcase that effectively displays products, their original prices, and discounted rates. It's ideal for stores looking for a simple, fast, and clean way to present their items with clear pricing.",
    features: [
      "Product cards with original and discounted prices",
      "Rendered dynamically with vanilla JavaScript",
      "Simple, fast and clean layout",
    ],
    category: "frontend",
    tech: ["JavaScript", "HTML5", "CSS3"],
    image: "/projects/product-showcase.webp",
    github: `${GITHUB}/Product-Showcase`,
    live: "https://product-showcase-ten.vercel.app",
    date: "2024-12-21",
    kind: "Personal project",
  },
  {
    slug: "edupress",
    name: "EduPress",
    description:
      "Responsive online learning platform landing site with course categories, featured courses and instructor highlights.",
    longDescription:
      "EduPress is an online learning platform designed to help you build skills and achieve your educational goals. Offering a variety of courses across top categories like Art & Design, Development, Communication, and Marketing, EduPress provides a seamless and engaging learning experience. With featured courses, expert instructors, and user-friendly tools like LearnPress LMS, it caters to students and educators alike. Whether you're starting a new career, enhancing your knowledge, or teaching others, EduPress is your go-to platform for growth and success.",
    features: [
      "Course categories: Art & Design, Development, Communication, Marketing and more",
      "Featured courses and instructor sections",
      "Fully responsive layout in pure HTML5 and CSS3",
    ],
    category: "frontend",
    tech: ["HTML5", "CSS3", "Responsive Design"],
    image: "/projects/edupress.webp",
    screenshot: "/projects/edupress-full.webp",
    github: `${GITHUB}/Edu-Press`,
    live: "https://edu-press-brown.vercel.app",
    date: "2024-10-30",
    kind: "Personal project",
  },
  {
    slug: "portfolio-v1",
    name: "Portfolio v1",
    description:
      "My previous personal portfolio — a React single-page app with project detail pages, a project slider and a skills section.",
    longDescription:
      "The first version of my personal portfolio, built with React and Vite. It introduces me, shows my skills with animated progress bars, lists my education and experience, and presents my projects in a grid and a slider, each with its own detail page linking to the live demo and source code.",
    features: [
      "Hero with CV download",
      "Skills section with progress bars",
      "Project grid, project slider and per-project detail pages (React Router)",
      "Contact section and social links",
    ],
    category: "frontend",
    tech: ["React", "JavaScript", "React Router", "Vite", "CSS3"],
    image: "/projects/portfolio-v1.webp",
    screenshot: "/projects/portfolio-v1-full.webp",
    github: `${GITHUB}/Portfolio`,
    live: "https://hooralmashhour-portfolio.vercel.app",
    date: "2025-05",
    kind: "Personal project",
  },
];
