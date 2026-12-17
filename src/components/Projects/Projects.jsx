import { motion, useInView } from 'framer-motion'
import { useRef, useState } from 'react'
import { FiGithub, FiExternalLink, FiFolder } from 'react-icons/fi'

import {
  SiDocker,
  SiKubernetes,
  SiArgo,
  SiJenkins,
  SiSonarqube,
  SiApachemaven,
  SiGit,
  SiTerraform,
  SiAnsible,
  SiPython,
  SiPrometheus,
  SiGrafana,
  SiHelm,
  SiMongodb,
  SiGithubactions,
  SiReact,
  SiLinux,
  SiAmazonwebservices
} from 'react-icons/si'

import './Projects.css'

const Projects = () => {

  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })
  const [hoveredProject, setHoveredProject] = useState(null)

  const projects = [

    // PROJECT 1
    {
      id: 1,

      title: 'AI-Powered DevSecOps CI/CD Automation',

      description:
        'Developed an automated DevSecOps CI/CD pipeline integrating application build, code quality analysis, security scanning and containerized deployment. Integrated Ollama to support AI-assisted reporting.',

      image: '/projects/maven-pipeline.png',

      tech: [
        { name: 'Jenkins', icon: SiJenkins },
        { name: 'Maven', icon: SiApachemaven },
        { name: 'Ansible', icon: SiAnsible },
        { name: 'Docker', icon: SiDocker },
        { name: 'Kubernetes', icon: SiKubernetes },
        { name: 'SonarQube', icon: SiSonarqube },
        { name: 'Python', icon: SiPython },
      ],

      features: [
        'Automated CI/CD Pipeline',
        'Code Quality Analysis',
        'Container Security Scanning',
        'AI-Assisted Reporting',
        'Kubernetes Deployment',
      ],

      github:
        'https://github.com/Shiva-Sajjanar/AI-Powered-DevSecOps-CI-CD-Automation',

      live: null,
      featured: true,
    },

    // PROJECT 2
    {
      id: 2,

      title: 'AWS Infrastructure Automation Using Terraform and Ansible',

      description:
        'Provisioned AWS cloud infrastructure using Terraform and automated Linux server configuration and software deployment using Ansible playbooks.',

      image: '/projects/azure-devops.png',

      tech: [
        { name: 'AWS', icon: SiAmazonwebservices },
        { name: 'Terraform', icon: SiTerraform },
        { name: 'Ansible', icon: SiAnsible },
        { name: 'Git', icon: SiGit },
        { name: 'Linux', icon: SiLinux },
      ],

      features: [
        'Infrastructure as Code',
        'AWS Resource Provisioning',
        'Automated Server Configuration',
        'Ansible Playbooks',
      ],

      github:
        'https://github.com/Shiva-Sajjanar/AWS-Infrastructure-Automation-Using-Terraform-and-Ansible',

      live: null,
      featured: true,
    },

    // PROJECT 3
    {
      id: 3,

      title: 'Automated Kubernetes Deployment Using GitOps and Argo CD',

      description:
        'Implemented a GitOps-based Kubernetes deployment workflow using Argo CD. Managed application deployment through Git repositories and integrated Helm for Kubernetes application management.',

      image: '/projects/deploy-strategies.png',

      tech: [
        { name: 'Kubernetes', icon: SiKubernetes },
        { name: 'Docker', icon: SiDocker },
        { name: 'Argo CD', icon: SiArgo },
        { name: 'GitHub', icon: SiGit },
        { name: 'Helm', icon: SiHelm },
        { name: 'Prometheus', icon: SiPrometheus },
        { name: 'Grafana', icon: SiGrafana },
      ],

      features: [
        'GitOps Workflow',
        'Automated Kubernetes Deployment',
        'Helm Chart Management',
        'Monitoring with Prometheus',
        'Grafana Dashboards',
      ],

      github:
        'https://github.com/Shiva-Sajjanar/Automated-Kubernetes-Deployment-Using-GitOps-and-Argo-CD',

      live: null,
      featured: true,
    },

    // PROJECT 4
    {
      id: 4,

      title: '11-Microservice CI/CD Pipeline on AWS EKS',

      description:
        'Designed an end-to-end CI/CD deployment project for a microservices-based application using Jenkins, Docker and Kubernetes on AWS EKS.',

      image: '/projects/github-actions.png',

      tech: [
        { name: 'AWS', icon: SiAmazonwebservices },
        { name: 'EC2', icon: SiAmazonwebservices },
        { name: 'EKS', icon: SiKubernetes },
        { name: 'Jenkins', icon: SiJenkins },
        { name: 'Docker', icon: SiDocker },
        { name: 'Linux', icon: SiLinux },
      ],

      features: [
        'Microservices Architecture',
        'Automated CI/CD',
        'Docker Containerization',
        'AWS EKS Deployment',
        'Kubernetes Management',
      ],

      // Add the correct repository URL when available.
      github: null,

      live: null,
      featured: false,
    },

    // PROJECT 5
    {
      id: 5,

      title: 'End-to-End MLOps Pipeline Using MLflow, Docker and Kubernetes',

      description:
        'Built an end-to-end MLOps project integrating MLflow for machine learning experiment tracking and Docker and Kubernetes for containerization and deployment.',

      image: '/projects/maven-pipeline.png',

      tech: [
        { name: 'Git', icon: SiGit },
        { name: 'MLflow', icon: SiPython },
        { name: 'Docker', icon: SiDocker },
        { name: 'Kubernetes', icon: SiKubernetes },
      ],

      features: [
        'Machine Learning Lifecycle',
        'Experiment Tracking',
        'Docker Containerization',
        'Kubernetes Deployment',
      ],

      github:
        'https://github.com/Shiva-Sajjanar/End-to-End-MLOps-Pipeline-Using-MLflow-Docker-and-Kubernetes.',

      live: null,
      featured: false,
    },

  ]

  const featuredProjects = projects.filter(p => p.featured)
  const otherProjects = projects.filter(p => !p.featured)

  return (

    <section className="projects" id="projects" ref={ref}>

      <div className="container">

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >

          <h2 className="section-title">
            Featured Projects
          </h2>

          <p className="section-subtitle">
            Cloud Infrastructure, DevOps Automation, DevSecOps,
            GitOps and MLOps Projects
          </p>

        </motion.div>

        {/* Featured Projects */}

        <div className="featured-projects">

          {featuredProjects.map((project, index) => (

            <motion.div
              key={project.id}
              className={`featured-project ${index % 2 !== 0 ? 'reverse' : ''}`}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.2 + index * 0.2 }}
              onMouseEnter={() => setHoveredProject(project.id)}
              onMouseLeave={() => setHoveredProject(null)}
            >

              <motion.div
                className="project-image-wrapper"
                whileHover={{ scale: 1.02 }}
              >

                <div className="project-image-overlay" />

                <img
                  src={project.image}
                  alt={project.title}
                  className="project-image"
                />

                <div className="project-tech-overlay">

                  {project.tech.map((tech) => (

                    <span key={tech.name} className="tech-badge">
                      <tech.icon />
                      {tech.name}
                    </span>

                  ))}

                </div>

              </motion.div>

              <div className="project-content">

                <h3 className="project-title">
                  {project.title}
                </h3>

                <div className="project-description glass-card">
                  <p>{project.description}</p>
                </div>

                <ul className="project-features">

                  {project.features.map((feature) => (

                    <li key={feature}>
                      <span className="feature-dot" />
                      {feature}
                    </li>

                  ))}

                </ul>

                <div className="project-links">

                  {project.github && (

                    <motion.a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="project-link"
                      aria-label={`GitHub repository for ${project.title}`}
                      whileHover={{ scale: 1.1, y: -3 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      <FiGithub />
                    </motion.a>

                  )}

                </div>

              </div>

            </motion.div>

          ))}

        </div>

        {/* Other Projects */}

        <motion.div
          className="other-projects-section"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.6 }}
        >

          <h3 className="other-title">
            Other Noteworthy Projects
          </h3>

          <div className="other-projects-grid">

            {otherProjects.map((project, index) => (

              <motion.div
                key={project.id}
                className="project-card glass-card"
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.4, delay: 0.7 + index * 0.1 }}
                whileHover={{ y: -10 }}
              >

                <div className="card-top">

                  <div className="folder-icon">
                    <FiFolder />
                  </div>

                  <div className="card-links">

                    {project.github && (

                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`GitHub repository for ${project.title}`}
                      >
                        <FiGithub />
                      </a>

                    )}

                  </div>

                </div>

                <h4 className="card-title">
                  {project.title}
                </h4>

                <p className="card-description">
                  {project.description}
                </p>

                <div className="card-tech">

                  {project.tech.map((tech) => (

                    <span key={tech.name} title={tech.name}>
                      <tech.icon />
                    </span>

                  ))}

                </div>

              </motion.div>

            ))}

          </div>

        </motion.div>

        {/* GitHub Profile */}

        <motion.div
          className="projects-cta"
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.8 }}
        >

          <a
            href="https://github.com/Shiva-Sajjanar"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-outline"
          >

            <FiGithub />
            View More on GitHub

          </a>

        </motion.div>

      </div>

    </section>

  )
}

export default Projects