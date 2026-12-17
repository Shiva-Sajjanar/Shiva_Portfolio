import { motion } from 'framer-motion'
import { FiGitCommit, FiClock } from 'react-icons/fi'
import './Experience.css'

const Experience = ({ isInView }) => {

  const experiences = [
    {
      id: 1,
      role: 'Cloud Engineer Intern',
      company: 'Shreyas Control System Private Limited',
      period: '12 Months',
      description:
        'Completed a 12-month internship working on cloud infrastructure, application deployment and DevOps practices, supporting cloud and deployment activities under the guidance of a senior engineer.',

      details: [
        'Assisted in managing AWS cloud infrastructure and supporting application hosting requirements.',
        'Worked with Linux environments for server administration, basic troubleshooting and system monitoring.',
        'Used Git and GitHub for source code management and version control.',
        'Worked with Docker to containerize applications and support deployment workflows.',
        'Assisted in configuring Jenkins CI/CD pipelines to automate application build and deployment processes.',
        'Used Terraform to understand and automate infrastructure provisioning.',
        'Supported application deployment, monitoring and infrastructure troubleshooting alongside a senior engineer.'
      ],

      skills: [
        'AWS',
        'Linux',
        'Git',
        'GitHub',
        'Docker',
        'Jenkins',
        'Terraform',
        'CI/CD',
        'Cloud Infrastructure'
      ],

      current: false,
    },
  ]

  return (
    <motion.div
      className="experience-section"
      id="experience"
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: 0.3 }}
    >

      <div className="section-header">
        <h2 className="section-title">Professional Experience</h2>
      </div>

      <div className="timeline-container">

        <div className="timeline-line"></div>

        {experiences.map((exp, index) => (

          <motion.div
            key={exp.id}
            className="timeline-row"
            initial={{ opacity: 0, x: -20 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.5, delay: index * 0.2 }}
          >

            <div className="timeline-node-container">
              <div className="timeline-node">
                <FiGitCommit />
              </div>
            </div>

            <div className="timeline-card glass-card">

              <div className="card-header">

                <div>
                  <h4 className="role-title">{exp.role}</h4>
                  <h5 className="company-name">{exp.company}</h5>
                </div>

                <div className="meta-info">
                  <span className="period-badge">
                    <FiClock className="meta-icon" />
                    {exp.period}
                  </span>
                </div>

              </div>

              <div className="card-body">

                <p className="description-text">
                  {exp.description}
                </p>

                <ul className="details-list">
                  {exp.details.map((detail, i) => (
                    <li key={i}>{detail}</li>
                  ))}
                </ul>

              </div>

              <div className="skills-container">
                {exp.skills.map(skill => (
                  <span key={skill} className="skill-tag">
                    #{skill}
                  </span>
                ))}
              </div>

            </div>

          </motion.div>

        ))}

      </div>

    </motion.div>
  )
}

export default Experience