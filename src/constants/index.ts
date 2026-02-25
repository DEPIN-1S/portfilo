import shifaclinic from "../assets/images/shifaclinic.png";
import athmasakhi from "../assets/images/athmasakhi.png";
import drin from "../assets/images/Drinuser.png";
import drinAdmin from "../assets/images/Drinadmin.png";
import drlifeboatstudent from "../assets/images/drlifeboatuser.png";
import drlifeboatadmin from "../assets/images/drlifeboatadmin.png";

export const navLinks = [
    {
        id: "about",
        title: "About",
    },

    {
        id: "skills",
        title: "Skills",
    },
    {
        id: "experience",
        title: "Experience",
    },
    {
        id: "projects",
        title: "Projects",
    },
    {
        id: "contact",
        title: "Contact",
    },
];



const technologies = [
    {
        category: "Frontend",
        items: [
            { name: "React.js", icon: "react" },
            { name: "JavaScript", icon: "javascript" },
            { name: "TypeScript", icon: "typescript" },
            { name: "HTML", icon: "html" },
            { name: "CSS", icon: "css" },
            { name: "Redux", icon: "redux" },
        ]
    },
    {
        category: "Backend",
        items: [
            { name: "Node.js", icon: "nodejs" },
            { name: "Express.js", icon: "nodejs" },
            { name: "RESTful API", icon: "api" },
            { name: "JWT", icon: "security" },
        ]
    },
    {
        category: "Database",
        items: [
            { name: "MySQL", icon: "mysql" },
            { name: "MongoDB", icon: "mongodb" },
        ]
    },
    {
        category: "AI & Automation",
        items: [
            { name: "Google Gemini API", icon: "ai" },
            { name: "LangChain", icon: "ai" },
        ]
    },
    {
        category: "UI & Styling",
        items: [
            { name: "Tailwind CSS", icon: "tailwind" },
            { name: "Bootstrap", icon: "bootstrap" },
            { name: "Material UI", icon: "mui" },
        ]
    },
    {
        category: "Cloud & Integrations",
        items: [
            { name: "AWS S3", icon: "aws" },
            { name: "Firebase", icon: "firebase" },
            { name: "Payment Gateway Integration", icon: "payment" },
            { name: "Shiprocket API", icon: "shiprocket" },
        ]
    },
    {
        category: "Tools & Others", // Renamed from Cloud & Tools to match user request better or split
        items: [
            { name: "GitHub / VS Code", icon: "github" },
            { name: "Git", icon: "git" },
            { name: "Docker", icon: "docker" },
            { name: "Postman", icon: "postman" },
            { name: "Jira", icon: "jira" },
        ]
    },
];

const experiences = [
    {
        title: "Full Stack Developer",
        company_name: "Lunar Enterprises",
        icon: "starbucks", // We'll need to update icons later, keeping structure for now
        iconBg: "#383E56",
        date: "Present",
        points: [
            "Built and maintained full-stack web applications using React.js, Node.js, and Express.js.",
            "Developed RESTful APIs and managed databases using MySQL.",
            "Implemented secure JWT-based authentication and role-based access control.",
            "Integrated Payment Gateway solutions and Shiprocket API for order and shipping management.",
            "Managed file uploads and storage using AWS S3 Bucket.",
            "Collaborated with cross-functional teams to deliver scalable, production-ready solutions.",
        ],
    },
    {
        title: "Back-End Developer",
        company_name: "Amiyon Solutions Pvt",
        icon: "tesla", // Placeholder
        iconBg: "#E6DEDD",
        date: "09/2024 – 08/2025",
        points: [
            "Developed scalable backend applications using Node.js, Express.js, and RESTful APIs.",
            "Designed and optimized databases using MySQL and MongoDB.",
            "Implemented JWT authentication and established role-based access control.",
            "Integrated various third-party APIs, including payment gateways and WhatsApp.",
            "Enhanced performance, security, and deployment processes.",
        ],
    },
    {
        title: "MERN Stack Developer",
        company_name: "Keytech Software Solutions LLP – Kozhikode",
        icon: "shopify",
        iconBg: "#383E56",
        date: "08/2023 – 09/2024",
        points: [
            "Developed and maintained full-stack web applications using MongoDB, Express.js, React.js, and Node.js (MERN stack).",
            "Designed scalable RESTful APIs and implemented secure JWT authentication and role-based access control (RBAC).",
            "Built dynamic and responsive frontend interfaces with React.js, ensuring seamless integration with backend services.",
            "Optimized database schemas, API performance, and application workflows for scalable, production-ready deployments.",
            "Collaborated with cross-functional teams to deliver enterprise-grade LMS, e-commerce, and business management solutions.",
        ],
    },
];

const testimonials = [
    // tailored or placeholders if none provided in resume
    {
        testimonial:
            "Depin's backend architecture scaled effortlessy, handling our increased traffic with zero downtime.",
        name: "Project Manager",
        designation: "PM",
        company: "Lunar Enterprises",
        image: "https://randomuser.me/api/portraits/men/5.jpg",
    },
];

const projects = [
    {
        name: "Medical Software (Shifaclinic)",
        description:
            "A complete hospital management backend supporting multiple operational workflows. Features patient registration, OPD/token management, digital consultations, pharmacy dispensing, and lab request management.",
        tags: [
            {
                name: "nodejs",
                color: "blue-text-gradient",
            },
            {
                name: "express",
                color: "green-text-gradient",
            },
            {
                name: "mysql",
                color: "pink-text-gradient",
            },
            {
                name: "jwt",
                color: "orange-text-gradient",
            },
        ],
        image: shifaclinic,
        source_code_link: "https://github.com/DEPIN-1S",
    },

    {
        name: "Yalfish E-commerce",
        description:
            "Architected and implemented a scalable RESTful e-commerce backend using Node.js and Express. Built secure JWT authentication with refresh token rotation, localization middleware, full user lifecycle APIs, cart system (guest & authenticated), and order management with payment processing.",
        tags: [
            { name: "nodejs", color: "blue-text-gradient" },
            { name: "express", color: "green-text-gradient" },
            { name: "mysql", color: "pink-text-gradient" },
            { name: "jwt", color: "orange-text-gradient" },
        ],
        image: "https://play-lh.googleusercontent.com/R0c3Gb2sXpLUUvaYECfPD1MUB1ozdpSWnyo66A9AieUCGS4d25D8Ox1qqomLefAlOAzB=w480-h960-rw",
        source_code_link: "https://play.google.com/store/apps/details?id=com.amiyon.yalfish&hl=en",
        playstore_link:
            "https://play.google.com/store/apps/details?id=com.amiyon.yalfish&hl=en",
    },

    {
        name: "Athmasakhi dating app",
        description:
            "Athmasakhi is a culturally focused, safety-first matrimony platform designed for meaningful, long-term relationships within the Malayalam-speaking and Kerala community. The platform emphasizes verified profiles, mutual-consent communication, and values-based matchmaking. Users can create detailed profiles and discover compatible partners based on location, age, and cultural preferences. Built with a strong focus on trust, privacy, and secure user interactions.",
        tags: [
            { name: "nodejs", color: "blue-text-gradient" },
            { name: "express", color: "green-text-gradient" },
            { name: "mysql", color: "pink-text-gradient" },
            { name: "jwt", color: "orange-text-gradient" },
            { name: "socket.io", color: "purple-text-gradient" }
        ],
        image: athmasakhi,
        source_code_link: "https://play.google.com/store/apps/details?id=com.arikematrimony.athmasakhi&referrer=utm_source%3Dappbrain%26utm_medium%3Dappbrain_web%26utm_campaign%3Dappbrain_web",
        playstore_link:
            "https://play.google.com/store/apps/details?id=com.arikematrimony.athmasakhi&referrer=utm_source%3Dappbrain%26utm_medium%3Dappbrain_web%26utm_campaign%3Dappbrain_web",
    },




    {
        name: "Drin E-commerce website",
        description:
            "A full-featured e-commerce platform enabling users to browse products, manage cart, and complete secure online purchases. Integrated Razorpay payment gateway for secure checkout and real-time payment verification. Implemented JWT-based authentication, order management, and optimized MySQL queries for high-performance product and transaction handling.",
        tags: [
            { name: "nodejs", color: "blue-text-gradient" },
            { name: "express", color: "green-text-gradient" },
            { name: "mysql", color: "pink-text-gradient" },
            { name: "jwt", color: "orange-text-gradient" },
            { name: "razorpay", color: "purple-text-gradient" }
        ],
        image: drin,
        source_code_link: "https://drinuser.lunarenterprises.co.in",
    },


    {
        name: "Drin E-commerce admin website",
        description:
            "Admin management system for the Drin e-commerce platform featuring sales reports, customer purchase analytics, and automated revenue calculations. Integrated Shiprocket API for courier partner management, shipment creation, and pickup scheduling. Designed secure admin authentication, order tracking, and real-time reporting dashboards.",
        tags: [
            { name: "nodejs", color: "blue-text-gradient" },
            { name: "express", color: "green-text-gradient" },
            { name: "mysql", color: "pink-text-gradient" },
            { name: "jwt", color: "orange-text-gradient" },
            { name: "razorpay", color: "purple-text-gradient" }
        ],
        image: drinAdmin,
        source_code_link: "https://drinadmin.lunarenterprises.co.in",
    },




    {
        name: "Drlifeboat Student",
        description:
            "A scalable Learning Management System (LMS) student portal enabling course enrollment, module access, assignment tracking, and attendance management. Implemented secure JWT-based authentication and role-based access control for students. Developed RESTful APIs for course consumption, progress tracking, and academic workflows with optimized MySQL performance.",
        tags: [
            { name: "nodejs", color: "blue-text-gradient" },
            { name: "express", color: "green-text-gradient" },
            { name: "mysql", color: "pink-text-gradient" },
            { name: "jwt", color: "orange-text-gradient" },
        ],
        image: drlifeboatstudent,
        source_code_link: "https://student.drlifeboat.com",
    },


    {
        name: "Drlifeboat Admin",
        description:
            "Administrative management system for the LMS platform supporting course creation, module management, student enrollment, and staff allocation. Implemented secure role-based access control (Admin, Staff) with JWT authentication. Built reporting features for attendance tracking, academic performance monitoring, and structured database workflows for scalable education management.",
        tags: [
            { name: "nodejs", color: "blue-text-gradient" },
            { name: "express", color: "green-text-gradient" },
            { name: "mysql", color: "pink-text-gradient" },
            { name: "jwt", color: "orange-text-gradient" },
        ],
        image: drlifeboatadmin,
        source_code_link: "https://admin.drlifeboat.com",
    }



];

export { technologies, experiences, testimonials, projects };
