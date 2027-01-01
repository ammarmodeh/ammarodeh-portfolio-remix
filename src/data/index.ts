import { FaWordpress, FaElementor } from "react-icons/fa";
import {
  SiBrevo,
  SiHostinger,
  SiJavascript,
  SiMysql,
  SiN8N,
  SiNextdotjs,
  SiPrisma,
  SiTypescript,
  SiWhatsapp,
  SiWoo,
} from "react-icons/si";

export type Project = {
  id: number;
  title: string;
  des: string;
  highlights?: string[]; // Key features, shown in the project dialog
  img: string; // Main preview image
  compareBefore?: string; // Design / Figma / Old version
  compareAfter?: string; // Final live app screenshot
  iconLists: (string | React.ComponentType<{ className?: string } | any>)[];
  link?: string; // Omit when there is no public site
};


export const navItems = [
  { name: "About", link: "#about" },
  { name: "Projects", link: "#projects" },
  { name: "Testimonials", link: "#testimonials" },
  { name: "Contact", link: "#contact" },
];

export const gridItems = [
  {
    id: 1,
    title: "I prioritize client collaboration, fostering open communication ",
    description: "",
    className: "lg:col-span-3 md:col-span-6 md:row-span-4 lg:min-h-[60vh]",
    imgClassName: "w-full h-full",
    titleClassName: "justify-end",
    img: "/b1.svg",
    spareImg: "",
  },
  {
    id: 2,
    title: "I'm very flexible with time zone communications",
    description: "",
    className: "lg:col-span-2 md:col-span-3 md:row-span-2",
    imgClassName: "",
    titleClassName: "justify-start",
    img: "",
    spareImg: "",
  },
  {
    id: 3,
    title: "My tech stack",
    description: "I constantly try to improve",
    className: "lg:col-span-2 md:col-span-3 md:row-span-2",
    imgClassName: "",
    titleClassName: "justify-center",
    img: "",
    spareImg: "",
  },
  {
    id: 4,
    title: "Tech enthusiast with a passion for development.",
    description: "",
    className: "lg:col-span-2 md:col-span-3 md:row-span-1",
    imgClassName: "",
    titleClassName: "justify-start",
    img: "/grid.svg",
    spareImg: "/b4.svg",
  },

  {
    id: 5,
    title: "Currently building a JS Animation library",
    description: "The Inside Scoop",
    className: "md:col-span-3 md:row-span-2",
    imgClassName: "absolute right-0 bottom-0 md:w-96 w-60",
    titleClassName: "justify-center md:justify-start lg:justify-center",
    img: "/b5.svg",
    spareImg: "/grid.svg",
  },
  {
    id: 6,
    title: "Do you want to start a project together?",
    description: "",
    className: "lg:col-span-2 md:col-span-3 md:row-span-1",
    imgClassName: "",
    titleClassName: "justify-center md:max-w-full max-w-60 text-center",
    img: "",
    spareImg: "",
  },
];

export const projects: Project[] = [
  {
    id: 5,
    title: "9 Legends Distro - Wholesale ERP & POS",
    des: "A full-stack ERP and point-of-sale platform for a wholesale distributor, covering purchasing, inventory, sales orders, invoicing and customer balances. Built with Next.js, TypeScript, Prisma and MySQL, and deployed on Hostinger (sign-in required).",
    highlights: [
      "Customer ordering portal with a product catalog, order tracking, invoices and account statements",
      "Invoice revisions, returns, credits and refunds that update stock and customer balances automatically",
      "Financial, sales and inventory reports",
      "Role-based permissions, audit logs, English/Arabic PDF invoices and daily backups",
      "Defined the requirements, and reviewed and tested the output of Claude, an AI coding agent used to speed up development",
    ],
    img: "/9-legends-main.webp",
    iconLists: [SiNextdotjs, SiTypescript, SiPrisma, SiMysql, SiHostinger],
    link: "https://9legendsdistro.com/",
  },
  {
    id: 1,
    title: "Intercultural Network - Travelers Community",
    des: "A full-stack MERN social media platform designed to connect users across cultures through content sharing and community engagement. Built with React, Node.js, Express, MongoDB, Redux, Material-UI, and TailwindCSS. Deployed on AWS EC2 with S3 for asset storage. Includes an Admin Dashboard for user management and analytics, a secure role-based Membership Gateway for content access control, and an advanced User Analytics Dashboard.",
    img: "/sma-main-2.webp",
    compareBefore: "/sma-before-2.png", // Figma / Design
    compareAfter: "/sma-after-2.webp",
    iconLists: [
      "/re.svg",
      "/nodejs.svg",
      "/expressjs2.svg",
      "/mongodb.svg",
      "/redux.svg",
      "/socket_io.svg",
      "/tail.svg",
      "/materialui.svg",
      "/aws.svg",
      "/nginx.svg",
    ],

    // link: "https://www.intercultural.network",
    link: "https://i-network.onrender.com/",
  },
  {
    id: 2,
    title: "AI-driven Task Tracker - Private Portal",
    des: "A private B2B web portal for quality assurance and team performance management at Nokia (Access restricted to employees). This full-stack task/violation tracking application uses AI to assist in evaluating team performance. It enables supervisors to log, track, and analyze team violations, generate detailed statistics and analytics dashboards, apply financial deductions or penalties, and manage theoretical & practical evaluation workflows. Features drag-and-drop task boards, advanced data grids, interactive charts (Chart.js + Recharts), export capabilities (CSV/Excel), QR code generation, and a comprehensive role-based admin system. Built with modern React 19 ecosystem, MUI, TailwindCSS, Redux Toolkit, React Query, and a secure Node.js/Express + MongoDB backend with JWT authentication.",
    img: "/qops-tracker.png",
    compareBefore: "/qops-tracker-comp1.png", // Figma / Design
    compareAfter: "/qops-tracker-comp2.png",
    iconLists: [
      "/re.svg",
      "/tail.svg",
      "/materialui.svg",
      "/redux.svg",
      "/nodejs.svg",
      "/expressjs2.svg",
      "/mongodb.svg",
      "/reactquery.svg",
      "/vercel.svg",
    ],
    link: "https://nokia-quality-b2b-platform-bfrq.vercel.app/auth",
  },
  {
    id: 3,
    title: "Bye Bye Etiquette - Food Truck Order Manager",
    des: "A full-stack web application for managing food truck operations, focused on creating, tracking, and fulfilling customer orders in real-time. Designed for food trucks based in Florida, USA, it features a cash-on-delivery system, interactive Google Maps integration for location tracking, live order updates via WebSockets, order history and analytics with interactive charts (Recharts & Chart.js), Excel export capabilities, and secure user authentication (Note: Account creation requires a US mobile number for verification, so it only works in the United States). Built with React 19, Redux Toolkit, TailwindCSS, Framer Motion for smooth animations, Firebase for additional services, and a robust Node.js/Express backend with MongoDB and Socket.io for real-time communication. Deployed on Render for scalable hosting.",
    img: "/bbe-main-2.webp",
    compareBefore: "/bbe-before-2.png", // Figma / Design
    compareAfter: "/bbe-after-2.webp",
    iconLists: [
      "/re.svg",
      "/tail.svg",
      "/redux.svg",
      "/nodejs.svg",
      "/expressjs2.svg",
      "/mongodb.svg",
      "/firebase.svg",
      "/socket_io.svg",
    ],
    link: "https://byebyeetiquette.onrender.com",
  },
  {
    id: 6,
    title: "GloryP - Bilingual Perfume Catalog",
    des: "A bilingual (English/Arabic) perfume catalog that lets customers browse and order through WhatsApp. Built with WordPress, WooCommerce and Elementor, with a responsive luxury design.",
    highlights: [
      "Product filters, customer reviews and a wishlist",
      "Custom WordPress plugin for special offers",
      "Client-editable Elementor widgets",
      "Site setup automated with WP-CLI",
      "Prompted Claude Code, an AI coding agent used to speed up development, and reviewed and tested its output",
    ],
    img: "/gloryp-main.webp",
    iconLists: [FaWordpress, FaElementor, SiWoo, SiWhatsapp],
    link: "https://gloryperfume.store/ar/",
  },
  {
    id: 4,
    title: "Perfume E-commerce Website (WordPress & Elementor)",
    des: "Developed and customized an e-commerce website for perfume retail using WordPress and Elementor, supporting both online sales and in-store operations. Designed responsive, user-friendly pages and optimized UI/UX to enhance customer browsing and purchase experience. Configured product catalog, checkout flow, and order management using WooCommerce. Enabled store management features including inventory updates, order tracking, and content management. Optimized website performance and usability for real-world customers.",
    img: "/rplka-main.webp",
    iconLists: [
      FaWordpress,
      FaElementor,
    ],


    link: "https://rplka.com/",
  },
  {
    id: 7,
    title: "Patient Tint Exemption Reminders - n8n Automation",
    des: "An n8n automation that retrieves, filters and processes patient tint exemption data, then emails renewal reminders automatically. It connects the VerifyMC API, custom JavaScript, n8n Data Tables and Brevo in one workflow.",
    highlights: [
      "VerifyMC API integration with dynamic pagination that fetches 5,500+ patient records",
      "Custom JavaScript that parses nested API responses and maps patient fields",
      "Record storage in n8n Data Tables",
      "Brevo email workflow for automated renewal reminders",
    ],
    img: "/n8n-reminder-main.svg",
    iconLists: [SiN8N, SiJavascript, SiBrevo],
  },
];


export const socialMedia = [
  {
    id: 1,
    name: "GitHub",
    img: "/git.svg",
    url: "https://github.com/ammarmodeh?tab=repositories", // ← Your real GitHub
  },
  {
    id: 3,
    name: "LinkedIn",
    img: "/link.svg",
    url: "https://www.linkedin.com/in/ammar-m-odeh-abbb36107", // ← Your real LinkedIn
  },
];
