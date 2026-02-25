import SectionWrapper from "../hoc/SectionWrapper";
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
    SiDocker,
    SiGit,
    SiFirebase
} from "react-icons/si";
import { FaGlobe, FaCreditCard, FaCode, FaTruck } from "react-icons/fa";

const getIcon = (name: string) => {
    switch (name.toLowerCase()) {
        case 'react.js':
        case 'react js':
            return <SiReact size={40} className="text-[#61DAFB]" />;
        case 'javascript':
            return <SiJavascript size={40} className="text-[#F7DF1E]" />;
        case 'typescript':
            return <SiTypescript size={40} className="text-[#3178C6]" />;
        case 'html':
            return <SiHtml5 size={40} className="text-[#E34F26]" />;
        case 'css':
            return <SiCss3 size={40} className="text-[#1572B6]" />;
        case 'redux':
            return <SiRedux size={40} className="text-[#764ABC]" />;
        case 'node.js':
        case 'node js':
            return <SiNodedotjs size={40} className="text-[#339933]" />;
        case 'express.js':
        case 'express js':
            return <SiExpress size={40} className="text-white" />;
        case 'restful api':
            return <FaGlobe size={40} className="text-[#D4AF37]" />; // Generic for API
        case 'jwt':
            return <FaCode size={40} className="text-white" />; // Generic for JWT
        case 'mysql':
            return <SiMysql size={40} className="text-[#00758F]" />;
        case 'mongodb':
            return <SiMongodb size={40} className="text-[#47A248]" />;
        case 'gemini api':
        case 'google gemini api':
            return <SiGoogle size={40} className="text-[#4285F4]" />; // Google G for Gemini
        case 'langchain':
            return <SiLangchain size={40} className="text-white" />;
        case 'tailwind css':
            return <SiTailwindcss size={40} className="text-[#06B6D4]" />;
        case 'bootstrap':
            return <SiBootstrap size={40} className="text-[#7952B3]" />;
        case 'material ui':
            return <SiMui size={40} className="text-[#0081CB]" />;
        case 'aws s3':
        case 'aws':
            return <SiAmazonwebservices size={40} className="text-[#FF9900]" />;
        case 'github':
        case 'github / vs code':
            return <SiGithub size={40} className="text-white" />;
        case 'postman':
            return <SiPostman size={40} className="text-[#FF6C37]" />;
        case 'jira':
            return <SiJira size={40} className="text-[#0052CC]" />;
        case 'payment gateway integration':
            return <FaCreditCard size={40} className="text-[#D4AF37]" />;
        case 'shiprocket api':
            return <FaTruck size={40} className="text-[#D4AF37]" />;
        case 'firebase':
            return <SiFirebase size={40} className="text-[#FFCA28]" />;
        case 'docker':
            return <SiDocker size={40} className="text-[#2496ED]" />;
        case 'git':
            return <SiGit size={40} className="text-[#F05032]" />;
        default:
            return <FaCode size={40} className="text-white" />;
    }
};

const Tech = () => {
    return (
        <div className='flex flex-col gap-10'>
            {technologies.map((category) => (
                <div key={category.category} className="flex flex-col gap-4">
                    <h3 className="text-white text-[24px] font-bold text-center sm:text-left pl-4 border-l-4 border-[#D4AF37]">
                        {category.category}
                    </h3>
                    <div className='flex flex-row flex-wrap justify-center sm:justify-start gap-10'>
                        {category.items.map((technology) => (
                            <div className='w-28 h-28 flex flex-col justify-center items-center gap-2' key={technology.name}>
                                <div className="w-20 h-20 bg-tertiary rounded-full flex justify-center items-center shadow-card p-2 border border-black-100 hover:border-[#D4AF37] transition-all hover:scale-110">
                                    {getIcon(technology.name)}
                                </div>
                                <p className="text-white text-[14px] font-bold text-center">{technology.name}</p>
                            </div>
                        ))}
                    </div>
                </div>
            ))}
        </div>
    );
};

export default SectionWrapper(Tech, "");
