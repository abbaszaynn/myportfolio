import {
  DraftingCompass,
  HandHelping,
  Blocks,
  Wrench,
  Code,
  Braces,
} from "lucide-react";
import { FaGithub, FaLinkedinIn, FaInstagram, FaWhatsapp, FaEnvelope } from "react-icons/fa6";

export const navItems = [
  { name: "Services", link: "#services" },
  { name: "Skills", link: "#skills" },
  { name: "Tech Stack", link: "#techstack" },
  { name: "Works", link: "#works" },
  { name: "Contact", link: "#contact" },
];

export const services = [
  {
    ico: <Code />,
    title: "AI & Machine Learning Development",
    description:
      "Develop intelligent applications using Python, TensorFlow, and scikit-learn — including image classification, NLP, and predictive models tailored to real-world problems.",
  },
  {
    ico: <Braces />,
    title: "Full-Stack Web Development",
    description:
      "Develop robust and scalable web applications using modern frameworks like React, Next.js, and Node.js. Focus on creating responsive, user-friendly interfaces with strong backend integration.",
  },
  {
    ico: <Blocks />,
    title: "AI-Powered Automation",
    description:
      "Implement intelligent workflow automation using tools such as N8N and custom Python scripts. Streamline business operations through AI-based decision-making and data processing pipelines.",
  },
  {
    ico: <HandHelping />,
    title: "Data Science & Model Optimization",
    description:
      "Perform data preprocessing, feature engineering, and model evaluation using libraries like TensorFlow, scikit-learn, and pandas. Optimize performance and interpret models with Explainable AI (LIME, SHAP).",
  },
  {
    ico: <DraftingCompass />,
    title: "System Optimizatoin & APIs",
    description:
      "Integrate third-party systems, REST APIs, and automation pipelines." +
      " Enable your product to connect with CRMs, payment gateways, and AI services efficiently to ensure reliability and scalability.",
  },
  {
    ico: <Wrench />,
    title: "System Integration and Maintenance ",
    description:
      "Monitor performance and troubleshoot issues promptly. " +
      "Regularly update code and technologies for security and compatibility",
  }
];

export const works = [
  {
    title: "MUST Multilingual Hate Speech Detection System",
    description:
      "A transformer-based model detecting hate speech in Urdu, Roman Urdu, and English texts. Fine-tuned BERT and XLM RoBERTa models to capture linguistic and contextual nuances for precise hate, offensive,and neutral classification.",
    className: "md:col-span-1",
    image: "/images/works/must-dashboard.jpg",
    images: [
      "/images/works/must-flagged.png", // 1. Wide landscape (Flagged Content)
      "/images/works/must-sidebar.png", // 2. Tall portrait (Sidebar)
      "/images/works/must-reports.png", // 3. Wide landscape (Reports & Audits)
    ],
    link: "https://mustdashboard.vercel.app/",
    folder: {
      cover: "Hate speech detection",
      line: "MUST · NLP moderation",
      footer: "Live build",
      tint: "#8b93ff",
      sheets: [
        { image: "/images/works/folders/must-1.jpg", title: "Command center", detail: "Monitoring pipeline" },
        { image: "/images/works/folders/must-2.jpg", title: "Threat analytics", detail: "Volume & flags" },
        { image: "/images/works/folders/must-3.jpg", title: "Campaign clustering", detail: "Coordinated posts" },
        { image: "/images/works/folders/must-4.jpg", title: "Legal framework", detail: "Detection to action" },
      ],
    }
  },
  {
    title: "GBMINES",
    description:
      "Durr & Zircon Consortium operates three licensed mining companies across Gilgit Baltistan, extracting copper, gold, lithium, nephrite and polymetallic ore under full regulatory compliance.",
    className: "md:col-span-1",
    image: "/images/works/gbnines.jpg",
    link: "https://gbmines.com/",
    folder: {
      cover: "Licensed mining portal",
      line: "Gilgit-Baltistan · Web",
      footer: "Live build",
      tint: "#d4af37",
      sheets: [
        { image: "/images/works/folders/gbmines-1.jpg", title: "Home", detail: "Minerals at source" },
        { image: "/images/works/folders/gbmines-2.jpg", title: "Commodities", detail: "Fourteen commodities" },
        { image: "/images/works/folders/gbmines-3.jpg", title: "Concessions", detail: "Ten licences" },
        { image: "/images/works/folders/gbmines-4.jpg", title: "Companies", detail: "Three-company consortium" },
      ],
    }
  },
  {
    title: "Durr & Zircon Mining Automation",
    description:
      "An internal operations platform for the Durr & Zircon Consortium that automates day-to-day mining workflows across the consortium's companies. Access is restricted to staff accounts created by an administrator, and all data is held in Pakistan. Demo credentials available on request.",
    className: "md:col-span-1",
    image: "/images/works/mining-automation.jpg",
    link: "https://automationmining.vercel.app/",
    folder: {
      cover: "Mining operations automation",
      line: "Durr & Zircon · Internal",
      footer: "Staff only",
      tint: "#62c8d4",
      sheets: [
        { image: "/images/works/folders/automation-1.jpg", title: "Sign-in", detail: "Karakoram hero" },
        { image: "/images/works/folders/automation-2.jpg", title: "Mobile access", detail: "Admin-issued accounts" },
      ],
    }
  },
  {
    title: "Consortium expenditure & accountability",
    description:
      "Durr Mines & Minerals · Zircon Mines Access is by invitation. Your email must already be on the consortium's director list — signing up with any other address will not grant access to either company's records. you can ask for demo and i can provide credentials",
    className: "md:col-span-1",
    image: "/images/works/zirconix.jpg",
    link: "https://zirconix.gbmines.com/",
    folder: {
      cover: "Expenditure & accountability",
      line: "Consortium · Finance",
      footer: "By invitation",
      tint: "#4fc59a",
      sheets: [
        { image: "/images/works/folders/zirconix-1.jpg", title: "Balances", detail: "Director overview" },
        { image: "/images/works/folders/zirconix-2.jpg", title: "Ledger", detail: "Per-company spend" },
        { image: "/images/works/folders/zirconix-3.jpg", title: "Sign-in", detail: "Invite-only access" },
      ],
    }
  },
  {
    title: "TheNest-Camp Management System",
    description: "A comprehensive camp management system featuring web and mobile interfaces for efficient scheduling, meal tracking, and activity management.",
    className: "md:col-span-1",
    image: "/images/works/thenest.png",
    link: "https://drive.google.com/drive/folders/1zKuvclKsyEmrHAwSKMqsxDo-utZOzC0U?usp=sharing",
    folder: {
      cover: "Camp management",
      line: "Web & mobile",
      footer: "Case study",
      tint: "#9ad46a",
      sheets: [
        { image: "/images/works/folders/thenest-1.jpg", title: "Camp app", detail: "Weather & activities" },
        { image: "/images/works/folders/thenest-2.jpg", title: "Daily board", detail: "Meals & schedules" },
      ],
    }
  },
  {
    title: "Mine Explorer- The Game of Stones",
    description:
      "AI-powered automation for geological report insights and real-time chatbot assistance for investors and visitors.",
    className: "md:col-span-1",
    image: "/images/works/gos.jpg",
    link: "https://gbmining.vercel.app/",
    folder: {
      cover: "Mine explorer",
      line: "AI · Investor portal",
      footer: "Game of stones",
      tint: "#e0894a",
      sheets: [
        { image: "/images/works/folders/gos-1.jpg", title: "Game of Stones", detail: "Landing" },
        { image: "/images/works/folders/gos-2.jpg", title: "The shaft", detail: "Scene art" },
        { image: "/images/works/folders/gos-3.jpg", title: "The rock face", detail: "Scene art" },
        { image: "/images/works/folders/gos-4.jpg", title: "Stone stairs", detail: "Scene art" },
      ],
    }
  },
  {
    title: "GB Legals - Advocate Zubair",
    description:
      "Website for an advocate of the Gilgit-Baltistan Chief Court, presenting civil, criminal, family and FIA practice areas, a step-by-step consultation process, articles and FAQs, with online consultation booking for clients across the region.",
    className: "md:col-span-1",
    image: "/images/works/gblegals.jpg",
    link: "https://www.gblegals.com/",
    folder: {
      cover: "Advocate website",
      line: "Gilgit-Baltistan · Legal",
      footer: "Live build",
      tint: "#c9583c",
      sheets: [
        { image: "/images/works/folders/gblegals-1.jpg", title: "Home", detail: "Desktop hero" },
        { image: "/images/works/folders/gblegals-2.jpg", title: "Chambers", detail: "Photography" },
        { image: "/images/works/folders/gblegals-3.jpg", title: "Mobile", detail: "Responsive home" },
        { image: "/images/works/folders/gblegals-4.jpg", title: "Practice areas", detail: "Civil \u00b7 Criminal \u00b7 Family" },
      ],
    }
  },
  {
    title: "Ushar - Dry Fruits from Gilgit-Baltistan",
    description:
      "E-commerce storefront for a Gilgit-Baltistan dry fruit brand selling almonds, walnuts, apricots and mixes, with a product catalogue, gift editions, shopping bag, cash-on-delivery checkout across Pakistan and a brand journal.",
    className: "md:col-span-1",
    image: "/images/works/ushaar.jpg",
    link: "https://ushaar-beta.vercel.app/",
    folder: {
      cover: "Dry fruit storefront",
      line: "Gilgit · E-commerce",
      footer: "Live build",
      tint: "#df8f4e",
      sheets: [
        { image: "/images/works/folders/ushaar-1.jpg", title: "Home", detail: "Harvest 2026" },
        { image: "/images/works/folders/ushaar-2.jpg", title: "Shop", detail: "Four ingredients" },
        { image: "/images/works/folders/ushaar-3.jpg", title: "Classic Mix", detail: "Product page" },
        { image: "/images/works/folders/ushaar-4.jpg", title: "Gift Edition", detail: "Pine-green box" },
      ],
    }
  },
  {
    title: "Aqua Guage",
    description:
      "Implemented using machine learning models to predict city rainfall",
    className: "md:col-span-1",
    image: "/images/works/work3.png",
    link: "/"
  },
  {
    title: "NLP Chatbot",
    description:
      "n AI chatbot using advanced NLP for accurate intent recognition, context-aware conversations, and natural language responses.",
    className: "md:col-span-1",
    image: "/images/works/work6.png",
    link: "/"
  },
  {
    title: "Tourism Information Portal",
    description:
      " a scalable portal with real-time booking, reviews, and ratings to enhance transparency and trust.",
    className: "md:col-span-1",
    image: "/images/works/work5.png",
    link: "/"
  },
];

export const certifications = [
  {
    title: "Generative AI Tools and Applications",
    issuer: "Edureka",
    link: "https://coursera.org/verify/BU4PQBY55P5X"
  },
  {
    title: "Generative AI for Workflow Automation",
    issuer: "Edureka",
    link: "https://coursera.org/verify/V5XKMOFJWN8J"
  },
  {
    title: "Generative AI and Prompt Engineering Essentials",
    issuer: "Edureka",
    link: "https://coursera.org/verify/LN02CPNCQF14"
  },
  {
    title: "Cyber Security - Application of AI",
    issuer: "Macquarie University",
    link: "https://coursera.org/verify/F4VFB10FYSBK"
  },
  {
    title: "Foundations of Project Management",
    issuer: "Coursera",
    link: "https://coursera.org/verify/YISBFYYADEVC"
  },
  {
    title: "Project Initiation: Starting a Successful Project",
    issuer: "Coursera",
    link: "https://coursera.org/verify/080H0DQWYFYP"
  },
  {
    title: "Project Planning: Putting It All Together",
    issuer: "Coursera",
    link: "https://coursera.org/verify/RPH58OJCJ5S0"
  },
  {
    title: "Project Execution: Running the Project",
    issuer: "Coursera",
    link: "https://coursera.org/verify/4ZRAA6KCPYME"
  },
  {
    title: "Agile Project Management",
    issuer: "Coursera",
    link: "https://coursera.org/verify/GR3KR6Z165H6"
  },
  {
    title: "Capstone: Applying Project Management in the Real World",
    issuer: "Coursera",
    link: "https://coursera.org/verify/LT52EUPZFWPB"
  }
];

export const socialMedia = [
  {
    id: 1,
    img: <FaLinkedinIn />,
    href: "http://www.linkedin.com/in/zain-abbas1",
  },
  {
    id: 2,
    img: <FaGithub />,
    href: "https://github.com/abbaszaynn",
  },
  {
    id: 3,
    img: <FaInstagram />,
    href: "https://www.instagram.com/abbas__zayn?igsh=MWVqb2V0ZjI1cHRucA==",
  },
  {
    id: 4,
    img: <FaWhatsapp />,
    href: "https://wa.me/923169244827",
  },
  {
    id: 5,
    img: <FaEnvelope />,
    href: "https://mail.google.com/mail/?view=cm&fs=1&to=abbaszayn08@gmail.com",
  },
];

export const skills = [
  { name: "AI/ML", description: "", percentage: 94 },
  { name: "Systems Architecture", description: "", percentage: 91 },
  { name: "Web Development", description: "", percentage: 89 },
  { name: "Cloud & DevOps", description: "", percentage: 92 },
  { name: "Business Development & Project Management", description: "", percentage: 89 },
];

export const skillsIcons = [
  "typescript",
  "javascript",
  "tensorflow",
  "opencv",
  "react",
  "numpy",
  "pandas",
  "html5",
  "css3",
  "nodedotjs",
  "matplotlib",
  "seaborn",
  "huggingface",
  "jupyter",
  "postgresql",
  "firebase",
  "nginx",
  "vercel",
  "testinglibrary",
  "kaggle",
  "cypress",
  "docker",
  "git",
  "scikit-learn",
  "github",
  "gitlab",
  "visualstudiocode",
  "pytorch",
  "mongodb",
  "figma",
  "python",
  "nextdotjs",
  "linux",
  "bash",
  "heroku",
  "azure",
  "aws",
  "googlecloud",
  "netlify",
  "n8n",
  "supabase",
  "keras",
  "fastapi",
  "flask",
  "postman",
  "rabbitmq",
  "apachekafka",
  "prometheus",
  "grafana",
  "kubernetes",
  "terraform",
  "ansible",
  "jenkins"
];
