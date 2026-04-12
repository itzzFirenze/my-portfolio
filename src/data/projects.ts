import { Blocks, Pizza, Bot, ShoppingCart, ExternalLink } from "lucide-react";

export interface Project {
   slug: string;
   title: string;
   description: string;
   tech: string[];
   iconName: "Blocks" | "Pizza" | "Bot" | "ShoppingCart";
   icon: React.ElementType;
   gradient: string;
   liveUrl: string;
   githubUrl: string;
   longDescription: string;
   features: string[];
}

export const PROJECTS: Project[] = [
   {
      slug: "blockchain-crowdfunding",
      title: "Blockchain Crowdfunding DApp",
      description:
         "Decentralized crowdfunding platform on Ethereum. Smart contracts handle fund management, ensuring transparency and trustless transactions.",
      tech: ["Solidity", "React", "Web3.js", "Ethereum", "MetaMask"],
      iconName: "Blocks",
      icon: Blocks,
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
   {
      slug: "food-ordering-mern",
      title: "Food Ordering Platform",
      description:
         "Full-stack MERN application with real-time order tracking, restaurant management, user authentication, and payment integration.",
      tech: ["MongoDB", "Express.js", "React", "Node.js", "JWT"],
      iconName: "Pizza",
      icon: Pizza,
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
      slug: "ai-exam-management",
      title: "AI Exam Management System",
      description:
         "Intelligent exam platform with AI-powered grading, OCR answer-sheet scanning, automated report generation, and cheat detection.",
      tech: ["MongoDB", "Express.js", "React", "Node.js", "OpenAI API"],
      iconName: "Bot",
      icon: Bot,
      gradient: "linear-gradient(135deg, #6366f1, #22d3ee)",
      liveUrl: "https://ai-exam-frontend-n8f4.onrender.com",
      githubUrl: "https://github.com/itzzFirenze/ai-exam.git",
      longDescription:
         "An end-to-end AI-powered exam management platform that automates grading via OCR text extraction and language model evaluation. Generates analytical reports for educators and flags potential academic integrity issues.",
      features: [
         "OCR-based answer sheet scanning",
         "AI-powered automated grading",
         "Plagiarism & cheat detection",
         "Detailed performance analytics dashboard",
      ],
   },
   {
      slug: "ecommerce-platform",
      title: "E-Commerce Platform",
      description:
         "Feature-rich e-commerce solution with product management, shopping cart, payment gateway, and admin analytics dashboard.",
      tech: ["MongoDB", "Express.js", "Node.js", "React"],
      iconName: "ShoppingCart",
      icon: ShoppingCart,
      gradient: "linear-gradient(135deg, #10b981, #06b6d4)",
      liveUrl: "https://antonys-store-frontend.onrender.com",
      githubUrl: "https://github.com/itzzFirenze/antonys-store.git",
      longDescription:
         "A fully-featured e-commerce web application built with PHP and MySQL. Includes product listing, category filtering, a shopping cart, secure Stripe checkout, and an admin panel for inventory and order management.",
      features: [
         "Product catalog with category filters",
         "Secure Stripe payment integration",
         "Order tracking & history",
         "Admin panels for inventory management",
      ],
   },
];
