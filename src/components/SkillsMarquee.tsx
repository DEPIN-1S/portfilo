import { motion } from "framer-motion";
import { technologies } from "../constants";
import {
    SiReact,
    SiJavascript,
    SiTypescript,
    SiHtml5,
    SiCss3,
    SiRedux,
    SiNodedotjs,
    SiExpress,
    SiMysql,
    SiMongodb,
    SiGoogle,
    SiLangchain,
    SiTailwindcss,
    SiBootstrap,
    SiMui,
    SiAmazonwebservices,
    SiGithub,
    SiPostman,
    SiJira,
    SiPostgresql,
    SiFirebase,
    SiDocker,
    SiGit
} from "react-icons/si";
import { FaGlobe, FaCreditCard, FaCode, FaTruck } from "react-icons/fa";

// Helper to get icon (duplicated from Tech.tsx for valid standalone usage)
const getIcon = (name: string) => {
    switch (name.toLowerCase()) {
        case 'react.js':
        case 'react js':
            return <SiReact size={50} className="text-[#61DAFB]" />;
        case 'javascript':
            return <SiJavascript size={50} className="text-[#F7DF1E]" />;
        case 'typescript':
            return <SiTypescript size={50} className="text-[#3178C6]" />;
        case 'html':
            return <SiHtml5 size={50} className="text-[#E34F26]" />;
        case 'css':
            return <SiCss3 size={50} className="text-[#1572B6]" />;
        case 'redux':
            return <SiRedux size={50} className="text-[#764ABC]" />;
        case 'node.js':
        case 'node js':
            return <SiNodedotjs size={50} className="text-[#339933]" />;
        case 'express.js':
        case 'express js':
            return <SiExpress size={50} className="text-white" />;
        case 'restful api':
            return <FaGlobe size={50} className="text-[#D4AF37]" />; // Generic for API
        case 'jwt':
            return <FaCode size={50} className="text-white" />; // Generic for JWT
        case 'mysql':
            return <SiMysql size={50} className="text-[#00758F]" />;
        case 'mongodb':
            return <SiMongodb size={50} className="text-[#47A248]" />;
        case 'gemini api':
        case 'google gemini api':
            return <SiGoogle size={50} className="text-[#4285F4]" />; // Google G for Gemini
        case 'langchain':
            return <SiLangchain size={50} className="text-white" />;
        case 'tailwind css':
            return <SiTailwindcss size={50} className="text-[#06B6D4]" />;
        case 'bootstrap':
            return <SiBootstrap size={50} className="text-[#7952B3]" />;
        case 'material ui':
            return <SiMui size={50} className="text-[#0081CB]" />;
        case 'aws s3':
        case 'aws':
            return <SiAmazonwebservices size={50} className="text-[#FF9900]" />;
        case 'github':
        case 'github / vs code':
            return <SiGithub size={50} className="text-white" />;
        case 'postman':
            return <SiPostman size={50} className="text-[#FF6C37]" />;
        case 'jira':
            return <SiJira size={50} className="text-[#0052CC]" />;
        case 'payment gateway integration':
            return <FaCreditCard size={50} className="text-[#D4AF37]" />;
        case 'shiprocket api':
            return <FaTruck size={50} className="text-[#D4AF37]" />;
        case 'postgresql':
            return <SiPostgresql size={50} className="text-[#336791]" />;
        case 'firebase':
            return <SiFirebase size={50} className="text-[#FFCA28]" />;
        case 'docker':
            return <SiDocker size={50} className="text-[#2496ED]" />;
        case 'git':
            return <SiGit size={50} className="text-[#F05032]" />;
        default:
            return <FaCode size={50} className="text-white" />;
    }
};

const SkillsMarquee = () => {
    // Flatten technology items from categories
    const allSkills = technologies.flatMap(category => category.items);
    // Duplicate list for seamless loop
    const marqueeSkills = [...allSkills, ...allSkills];

    return (
        <div className="w-full overflow-hidden relative mt-10">
            {/* Header */}
            <h2 className="text-center text-white text-[30px] font-bold mb-10 tracking-wider">
                Skills
            </h2>

            {/* Gradient Masks for Fade Effect at Edges */}
            <div className="absolute top-0 left-0 z-10 w-20 h-full bg-gradient-to-r from-primary to-transparent" />
            <div className="absolute top-0 right-0 z-10 w-20 h-full bg-gradient-to-l from-primary to-transparent" />

            <motion.div
                className="flex gap-10 w-max"
                animate={{ x: [0, -1920] }} // Adjust based on total width
                transition={{
                    x: {
                        repeat: Infinity,
                        repeatType: "loop",
                        duration: 30, // Adjust speed
                        ease: "linear",
                    },
                }}
            >
                {marqueeSkills.map((skill, index) => (
                    <div
                        key={`${skill.name}-${index}`}
                        className="w-[150px] h-[150px] bg-[#1d1836] rounded-2xl flex flex-col items-center justify-center p-4 border border-[#00cea8] shadow-[0_0_15px_#00cea8] transform hover:scale-110 transition-transform duration-300"
                    >
                        {getIcon(skill.name)}
                        <p className="text-white text-[16px] font-bold mt-4 text-center">{skill.name}</p>
                    </div>
                ))}
            </motion.div>
        </div>
    );
};

export default SkillsMarquee;
