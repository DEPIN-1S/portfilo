import { motion } from "framer-motion";
import { styles } from "../styles";
import { experiences } from "../constants";
import { textVariant } from "../utils/motion";

const ExperienceCard = ({ experience }: any) => {
    return (
        <div className="flex flex-col md:flex-row gap-4 md:gap-10 items-start w-full relative">
            {/* Timeline Line */}
            <div className="flex flex-col items-center mx-auto md:mx-0">
                <div className="w-4 h-4 rounded-full bg-[#D4AF37]" />
                <div className="w-1 h-full bg-gradient-to-b from-[#D4AF37] to-transparent min-h-[100px]" />
            </div>

            {/* Content */}
            <div className="bg-[#1d1836] p-6 rounded-2xl w-full relative mb-10">
                <div className="flex justify-between items-center mb-2">
                    <h3 className="text-white text-[24px] font-bold">{experience.title}</h3>
                    <p className="text-secondary text-[14px] font-semibold" style={{ margin: 0 }}>
                        {experience.date}
                    </p>
                </div>
                <p className="text-secondary text-[16px] font-semibold mb-4" style={{ margin: 0 }}>
                    {experience.company_name}
                </p>

                <ul className="mt-5 list-disc ml-5 space-y-2">
                    {experience.points.map((point: string, index: number) => (
                        <li
                            key={`experience-point-${index}`}
                            className="text-white-100 text-[14px] pl-1 tracking-wider"
                        >
                            {point}
                        </li>
                    ))}
                </ul>
            </div>
        </div>
    );
};

const Experience = () => {
    return (
        <section className={`${styles.padding} max-w-7xl mx-auto relative z-0`}>
            <span className="hash-span" id="experience">
                &nbsp;
            </span>
            <motion.div variants={textVariant() as any}>
                <p className={`${styles.sectionSubText} text-center`}>
                    What I have done so far
                </p>
                <h2 className={`${styles.sectionHeadText} text-center`}>
                    Work Experience.
                </h2>
            </motion.div>

            <div className="mt-20 flex flex-col gap-10">
                {experiences.map((experience, index) => (
                    <ExperienceCard key={`experience-${index}`} experience={experience} />
                ))}
            </div>
        </section>
    );
};

export default Experience;
