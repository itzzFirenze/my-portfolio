import { Blocks, Pizza, Bot, ShoppingCart, ExternalLink, Globe } from "lucide-react";

export interface Project {
   slug: string;
   title: string;
   description: string;
   tech: string[];
   iconName: "Blocks" | "Pizza" | "Bot" | "ShoppingCart" | "Globe" | "Trophy";
   icon: React.ElementType | string;
   logoSize?: number;
   gradient: string;
   liveUrl: string;
   githubUrl: string;
   longDescription: string;
   features: string[];
}

export const PROJECTS: Project[] = [
   {
      slug: "ai-exam-management",
      title: "AI Exam Management System",
      description:
         "Exam platform that turns uploaded study-material PDFs into multiple-choice exams using OCR and AI, with automatic scoring of student answers.",
      tech: ["MongoDB", "Express.js", "React", "Node.js", "Gemini API", "Tesseract.js"],
      iconName: "Bot",
      icon: "/logo/aiexam-logo.svg",
      logoSize: 45,
      gradient: "linear-gradient(135deg, #6366f1, #22d3ee)",
      liveUrl: "https://ai-exam-frontend-n8f4.onrender.com",
      githubUrl: "https://github.com/itzzFirenze/ai-exam.git",
      longDescription:
         "An AI-powered exam platform that extracts text from uploaded study-material PDFs using OCR (Tesseract.js) and generates multiple-choice question sets with the Gemini API. Questions are stored with their answer keys, so student submissions are scored automatically.",
      features: [
         "OCR text extraction from study-material PDFs",
         "AI-generated multiple-choice questions with answer keys",
         "Automatic scoring of student submissions",
         "Exam management and user authentication",
      ],
   },
   {
      slug: "pitwall",
      title: "F1 Telemetry & Analytics Dashboard",
      description:
         "A Formula 1 analytics platform featuring telemetry visualization, race replays, circuit exploration, driver comparisons, and championship insights.",
      tech: [
         "React",
         "TypeScript",
         "Tailwind CSS",
         "Framer Motion",
         "Java Spring Boot",
         "Supabase (PostgreSQL)",
         "OpenF1 API",
         "Jolpica API"
      ],
      iconName: "Trophy",
      icon: "/logo/pitwall-logo.png",
      logoSize: 45,
      gradient: "linear-gradient(135deg, #dc2626, #f59e0b)",
      liveUrl: "https://f1-dashboard-six-sage.vercel.app/",
      githubUrl: "https://github.com/itzzFirenze/f1-dashboard.git",
      longDescription:
         "Pitwall is a Formula 1 telemetry and analytics platform designed to provide a deeper understanding of race performance beyond traditional standings and results. The application combines telemetry visualization, interactive race replays, circuit intelligence, driver and constructor insights, and advanced performance analytics into a unified dashboard experience.",
      features: [
         "Driver vs Driver telemetry battles with speed, throttle, brake, RPM, gear, and DRS comparisons",
         "Interactive race replay system with SVG track maps and playback controls",
         "Circuit explorer featuring DRS zones, sectors, speed traps, and corner information",
         "Head-to-head driver and constructor performance comparisons",
         "Detailed driver and team profiles with historical and seasonal insights",
         "Race analytics dashboard with consistency and performance tracking",
      ],
   },
   {
      slug: "xmigrate-website",
      title: "Xmigrate Company Website",
      description:
         "Modern, responsive company website showcasing services and business offerings with a clean and interactive UI.",
      tech: ["Next.js", "Tailwind CSS"],
      iconName: "Globe",
      icon: "/logo/xmigrate-logo.svg",
      logoSize: 45,
      gradient: "linear-gradient(135deg, #6366f1, #06b6d4)",
      liveUrl: "https://xmigrate-web.netlify.app/",
      githubUrl: "https://github.com/itzzFirenze/xmigrate-web",
      longDescription:
         "Developed a responsive and visually appealing company website for Xmigrate using Next.js and Tailwind CSS. The platform presents company services, information, and contact details through a clean, modern interface optimized for performance and user experience.",
      features: [
         "Fully responsive design across devices",
         "Modern UI with Tailwind CSS",
         "Optimized performance using Next.js",
         "Service showcase and company information pages",
      ],
   },
   {
      slug: "ecommerce-platform",
      title: "E-Commerce Platform",
      description:
         "Full-stack e-commerce solution built for a family-run boutique, with product management, shopping cart, wishlist, order processing, and an admin analytics dashboard.",
      tech: ["MongoDB", "Express.js", "Node.js", "React"],
      iconName: "ShoppingCart",
      icon: "/logo/antonys-logo.png",
      logoSize: 45,
      gradient: "linear-gradient(135deg, #10b981, #06b6d4)",
      liveUrl: "https://antonys-store-frontend.onrender.com",
      githubUrl: "https://github.com/itzzFirenze/antonys-store.git",
      longDescription:
         "A full-stack MERN e-commerce application built for a family-run boutique. Includes product browsing, a shopping cart, wishlist, order processing, and a role-based admin panel for managing products, inventory, and orders, with an analytics dashboard.",
      features: [
         "Product discovery and browsing",
         "Shopping cart and wishlist",
         "Order processing and history",
         "Role-based admin panel with inventory management and analytics",
      ],
   },
   {
      slug: "food-ordering-mern",
      title: "Food Ordering Platform",
      description:
         "Full-stack MERN application with real-time order tracking, restaurant management, user authentication, and payment integration.",
      tech: ["MongoDB", "Express.js", "React", "Node.js", "JWT"],
      iconName: "Pizza",
      icon: "/logo/cravyo-logo.png",
      gradient: "linear-gradient(135deg, #f97316, #eab308)",
      liveUrl: "https://food-delivery-app-frontend-ocvi.onrender.com",
      githubUrl: "https://github.com/itzzFirenze/Food-Delivery-app.git",
      longDescription:
         "A production-grade food ordering platform built on the MERN stack. Features multi-restaurant support, real-time order status updates, a cart system, and secure JWT-based authentication for customers and restaurant owners.",
      features: [
         "Real-time order tracking via WebSockets",
         "Multi-restaurant support",
         "Secure JWT authentication",
         "Admin dashboard for restaurant owners",
      ],
   },
   {
      slug: "blockchain-crowdfunding",
      title: "Blockchain Crowdfunding DApp",
      description:
         "Decentralized crowdfunding platform on Ethereum. Smart contracts handle fund management, ensuring transparency and trustless transactions.",
      tech: ["Solidity", "React", "Web3.js", "Ethereum", "MetaMask"],
      iconName: "Blocks",
      icon: "/logo/bc-logo.png",
      gradient: "linear-gradient(135deg, #f59e0b, #ef4444)",
      liveUrl: "https://crowdfunding-bc.onrender.com/",
      githubUrl: "https://github.com/itzzFirenze/CrowdFunding-bc.git",
      longDescription:
         "A fully decentralized crowdfunding platform where campaign funds are managed through Ethereum smart contracts. Users can create campaigns, pledge funds, and withdraw only when goals are met — all without a central authority.",
      features: [
         "Smart contract-based fund escrow",
         "MetaMask wallet integration",
         "Real-time campaign progress tracking",
         "Refund mechanism for failed campaigns",
      ],
   },
];