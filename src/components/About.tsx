import { motion } from "framer-motion";
import { styles } from "../styles";
import { fadeIn, textVariant } from "../utils/motion";
import SkillsMarquee from "./SkillsMarquee";



const About = () => {
    return (
        <section className={`${styles.padding} max-w-7xl mx-auto relative z-0`}>
            <span className='hash-span' id='about'>
                &nbsp;
            </span>
            <motion.div variants={textVariant() as any}>
                <p className={styles.sectionSubText}>Introduction</p>
                <h2 className={styles.sectionHeadText}>Overview.</h2>
            </motion.div>

            <motion.p
                variants={fadeIn("", "", 0.1, 1) as any}
                className='mt-4 text-secondary text-[17px] max-w-3xl leading-[30px]'
            >
                Backend Developer with 3+ years of experience architecting and developing
                scalable server-side applications and RESTful APIs for LMS, healthcare, and
                enterprise systems. Strong expertise in Node.js, Express.js, database schema
                design (MongoDB, MySQL), authentication & authorization (JWT, RBAC), and
                third-party API integrations. Committed to clean code practices, maintainable
                backend architecture, high-availability systems, and AI-assisted engineering workflows.
            </motion.p>
            {/* 
            {/* Skills Marquee */}

            <div className='mt-20'>
                <SkillsMarquee />
            </div>
        </section >
    );
};

export default About;
