import { motion, useInView } from 'framer-motion'
import { useRef, useState } from 'react'
import { FiCode, FiServer, FiCloud, FiTerminal } from 'react-icons/fi'
import { SiDocker, SiKubernetes, SiAmazonwebservices, SiTerraform, SiJenkins, SiLinux, SiAnsible, SiPrometheus, SiGrafana, SiPython, SiGnubash, SiGit, SiGithubactions, SiSonarqube, SiHelm, SiNginx, SiArgo, SiElasticstack, SiIstio, SiJfrog, SiSonatype } from 'react-icons/si'
// Using generic icons for missing specific ones
import { FaJava } from 'react-icons/fa'
import { VscAzureDevops } from 'react-icons/vsc'

import Experience from '../Experience/Experience'
import Education from '../Education/Education'
import './About.css'

const About = () => {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })
  const [activeCategory, setActiveCategory] = useState('All')



  // User's Skills Data with Categories
  const allSkills = [

  // Cloud
  { name: 'AWS', category: 'Cloud', level: 70, icon: SiAmazonwebservices, color: '#FF9900' },

  // Infrastructure as Code
  { name: 'Terraform', category: 'IaC', level: 70, icon: SiTerraform, color: '#7B42BC' },
  { name: 'Ansible', category: 'IaC', level: 65, icon: SiAnsible, color: '#EE0000' },

  // Containerization
  { name: 'Docker', category: 'Containers', level: 80, icon: SiDocker, color: '#2496ED' },
  { name: 'Kubernetes', category: 'Containers', level: 65, icon: SiKubernetes, color: '#326CE5' },

  // CI/CD
  { name: 'Jenkins', category: 'CI/CD', level: 75, icon: SiJenkins, color: '#D24939' },
  { name: 'GitHub Actions', category: 'CI/CD', level: 70, icon: SiGithubactions, color: '#2088FF' },
  { name: 'SonarQube', category: 'CI/CD', level: 60, icon: SiSonarqube, color: '#00dcf4' },

  // Version Control
  { name: 'Git', category: 'Version Control', level: 80, icon: SiGit, color: '#F05032' },
  { name: 'GitHub', category: 'Version Control', level: 80, icon: SiGithubactions, color: '#FFFFFF' },

  // Operating System
  { name: 'Linux', category: 'Operating System', level: 80, icon: SiLinux, color: '#FCC624' },

  // Programming
  { name: 'Python', category: 'Programming', level: 50, icon: SiPython, color: '#3776AB' },
  { name: 'Bash', category: 'Programming', level: 65, icon: SiGnubash, color: '#4EAA25' },

  // Monitoring
  { name: 'Prometheus', category: 'Monitoring', level: 60, icon: SiPrometheus, color: '#E6522C' },
  { name: 'Grafana', category: 'Monitoring', level: 60, icon: SiGrafana, color: '#F46800' },

]

  const categories = ['All', ...new Set(allSkills.map(s => s.category))]

  const filteredSkills = activeCategory === 'All'
    ? allSkills
    : allSkills.filter(s => s.category === activeCategory)

  const services = [
    { icon: FiCloud, title: 'Cloud Infrastructure', description: 'Engineering and managing scalable cloud environments on AWS.' },
    { icon: FiTerminal, title: 'Infrastructure as Code', description: 'Automating infrastructure provisioning with Terraform and Ansible.' },
    { icon: FiServer, title: 'CI/CD Automation', description: 'Building robust pipelines with Jenkins and GitHub Actions.' },
    { icon: SiDocker, title: 'Containerization', description: 'Orchestrating containerized applications using Docker and Kubernetes.' },
  ]

  return (
    <section className="about" id="about" ref={ref}>
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <h2 className="section-title">About Me</h2>
          <p className="section-subtitle">
            Building Cloud Infrastructure and Automating Software Delivery
          </p>
        </motion.div>

        <div className="about-grid">
          {/* Bio Section */}
          <motion.div
            className="about-bio glass-card"
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div className="bio-header">
              <div className="bio-image">
                <span>SS</span>
              </div>

              <div className="bio-info">
                <h3>SHIVA SAJJANAR</h3>
                <p className="bio-title">Cloud & DevOps Engineer</p>
                <p className="bio-location">📍 Haveri, Karnataka, India</p>
              </div>
            </div>

            <div className="bio-content">
              <p>
                I am an aspiring
                <span className="highlight"> Cloud and DevOps Engineer</span>
                with a background in Electrical and Electronics Engineering.
                I am passionate about cloud computing, infrastructure automation,
                continuous integration and continuous deployment.
              </p>

              <p>
                I have hands-on experience building practical projects using
                <span className="highlight"> AWS, Linux, Docker, Kubernetes,
                Jenkins and Terraform</span>. I enjoy automating workflows,
                managing infrastructure and learning modern cloud technologies.
              </p>
            </div>

            <div className="bio-tags">
              <span className="tag">Cloud Computing</span>
              <span className="tag">DevOps Automation</span>
              <span className="tag">CI/CD Pipelines</span>
            </div>
          </motion.div>

          {/* Experience Section (Integrated) */}
          <Experience isInView={isInView} />

          {/* New Skills Section with Filters */}
          <motion.div
            className="about-skills-container"
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <h3 className="section-title text-center" style={{ marginBottom: '1rem' }}>Technical Skills</h3>

            {/* Filter Buttons */}
            <div className="skills-filter">
              {categories.map(category => (
                <button
                  key={category}
                  className={`filter-btn ${activeCategory === category ? 'active' : ''}`}
                  onClick={() => setActiveCategory(category)}
                >
                  {category}
                </button>
              ))}
            </div>

            {/* Skills Grid */}
            <div className="skills-grid-new">
              {filteredSkills.map((skill, index) => (
                <motion.div
                  key={skill.name}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.3 }}
                  className="skill-card-new"
                >
                  <div className="skill-icon-new">
                    <skill.icon style={{ color: skill.color }} />
                  </div>
                  <div className="skill-info-new">
                    <h4>{skill.name}</h4>
                    <span className="skill-cat">{skill.category}</span>
                  </div>

                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Education Section */}
          <Education isInView={isInView} />

        </div>

        {/* Services */}
        <motion.div
          className="services-grid"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.7 }}
        >
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              className="service-card glass-card"
              whileHover={{ y: -10 }}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.4, delay: 0.8 + index * 0.1 }}
            >
              <div className="service-icon">
                <service.icon />
              </div>
              <h4>{service.title}</h4>
              <p>{service.description}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

export default About
