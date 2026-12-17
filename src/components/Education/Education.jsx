import { motion } from 'framer-motion'
import { FiBookOpen } from 'react-icons/fi'
import './Education.css'

const Education = ({ isInView }) => {

    const education = [
        {
            id: 1,
            icon: '🎓',
            degree: 'B.E. – Electrical & Electronics Engineering',
            institution: 'The National Institute of Engineering, Mysuru',
            period: '2021 - 2025',
            description:
                'Completed undergraduate engineering studies with a foundation in electrical systems, electronics, engineering fundamentals and technical problem-solving.'
        },
        {
            id: 2,
            icon: '📚',
            degree: 'PUC – PCMB',
            institution: "KLE Society's Gudleppa Hallikeri College, Haveri",
            period: '2019 - 2021',
            description:
                'Studied Physics, Chemistry, Mathematics and Biology, developing analytical and problem-solving skills.'
        },
        {
            id: 3,
            icon: '🏫',
            degree: 'SSLC',
            institution: 'Government High School, Sangur',
            period: '2018 - 2019',
            description:
                'Completed secondary school education with a strong academic foundation.'
        }
    ]

    return (
        <motion.div
            className="education-section"
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.5 }}
        >

            <h3 className="education-title">
                <FiBookOpen /> Education
            </h3>

            <div className="education-grid">

                {education.map((edu) => (

                    <motion.div
                        key={edu.id}
                        className="education-card glass-card"
                        whileHover={{ y: -5 }}
                    >

                        <div className="edu-icon">
                            {edu.icon}
                        </div>

                        <div className="edu-content">

                            <h4>{edu.degree}</h4>

                            <p className="edu-institution">
                                {edu.institution}
                            </p>

                            <p className="edu-description">
                                {edu.description}
                            </p>

                            <p className="edu-institution">
                                {edu.period}
                            </p>

                            <p className="edu-result">
                                {edu.result}
                            </p>

                        </div>

                    </motion.div>

                ))}

            </div>

        </motion.div>
    )
}

export default Education