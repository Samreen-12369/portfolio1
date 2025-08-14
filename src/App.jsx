import React, { useState, useEffect } from 'react';
import './Portfolio.css'; // Import the CSS file

const Portfolio = () => {
  const [activeSection, setActiveSection] = useState('home');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const sections = ['home', 'about', 'skills', 'projects', 'contact'];
      const scrollPosition = window.scrollY + 100;

      sections.forEach(section => {
        const element = document.getElementById(section);
        if (element) {
          const { offsetTop, offsetHeight } = element;
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setActiveSection(section);
          }
        }
      });
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setIsMobileMenuOpen(false);
  };

  const projects = [
    {
      title: "AI-Powered Dental Disease Detection [FYP]",
      description: "Design and develop a deep learning-based system to detect dental diseases, such as tooth decay, gingivitis, and periodontitis, from intraoral images. Utilizing advanced computer vision and machine learning techniques for accurate medical diagnosis.",
      tech: ["Python", "Deep Learning", "Computer Vision", "TensorFlow", "Medical Imaging"],
      features: ["Disease detection", "Image analysis", "Medical diagnosis", "Deep learning model"],
      demo: "#",
      github: "#"
    },
    {
      title: "Modern Frontend Template",
      description: "Production-ready React application template with modern design principles. Built with Vite for optimal performance, featuring responsive design, SEO optimization, and professional UI components for business applications.",
      tech: ["React.js", "Vite", "Modern CSS", "Responsive Design", "SEO"],
      features: ["Lightning-fast builds", "Mobile-first design", "SEO optimized", "Professional UI"],
      demo: "https://website-gyx4.vercel.app/",
      github: "#"
    },
    {
      title: "n8n Automation Workflows",
      description: "Enterprise-grade automation solutions delivering 60% efficiency improvements. Integrated email-to-Slack notifications, YouTube transcription pipelines, and customer success automation with seamless API connections.",
      tech: ["n8n", "API Integration", "Workflow Automation", "Webhooks"],
      features: ["95% faster response times", "Automated transcription", "Customer success bot", "Real-time notifications"],
      demo: "#",
      github: "#"
    },
    {
      title: "Upwork Job Scraper System",
      description: "Sophisticated web scraping system with GraphQL integration, real-time job monitoring, and intelligent data processing. Handles thousands of job postings with smart filtering and automated categorization for freelance opportunities.",
      tech: ["Python", "GraphQL", "Web Scraping", "Data Processing", "Real-time APIs"],
      features: ["GraphQL integration", "Real-time monitoring", "Smart filtering", "Data validation"],
      demo: "#",
      github: "#"
    }
  ];

  const skills = {
    "Programming": ["Python", "C++", "Java", "HTML", "CSS", "JavaScript", "PHP"],
    "Data Science": ["Pandas", "NumPy", "Matplotlib", "Machine Learning", "Deep Learning"],
    "Frameworks": ["Flutter", "Laravel", "ReactJS", "Bootstrap", "TailwindCSS"],
    "Development": ["Full-Stack Web Development", "Responsive Design", "WordPress"],
    "Database & Tools": ["SQL", "XAMPP", "Git", "GitHub", "VS Code", "Power BI", "Figma"]
  };

  const contactInfo = {
    email: "samreenajmal430@gmail.com",
    phone: "0300-1016533",
    linkedin: "https://linkedin.com/in/samreen-ajmal-967304264",
    github: "https://github.com/Samreen-12369",
    location: "Lahore, Pakistan"
  };

  return (
    <div className="portfolio">
      {/* Navigation */}
      <nav className="navbar">
        <div className="nav-content">
          <div className="logo">Portfolio</div>
          <div className="nav-links">
            {['home', 'about', 'skills', 'projects', 'contact'].map((item) => (
              <button
                key={item}
                onClick={() => scrollToSection(item)}
                className={activeSection === item ? 'active' : ''}
              >
                {item}
              </button>
            ))}
          </div>
          <div 
            className="mobile-menu"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            <span></span>
            <span></span>
            <span></span>
          </div>
        </div>
        
        {/* Mobile Menu Dropdown */}
        {isMobileMenuOpen && (
          <div className="mobile-dropdown">
            {['home', 'about', 'skills', 'projects', 'contact'].map((item) => (
              <button
                key={item}
                onClick={() => scrollToSection(item)}
                className={activeSection === item ? 'active' : ''}
              >
                {item}
              </button>
            ))}
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section id="home" className="hero">
        <div className="hero-content">
          <h1 className="animate-fade-in">Samreen Ajmal</h1>
          <p className="subtitle animate-fade-in-delay-1">Software Engineering Student & Full-Stack Developer</p>
          <p className="description animate-fade-in-delay-2">
            Detail-oriented Software Engineering student with robust web development foundations transitioning to data science. 
            Combines front-end expertise with emerging analytical capabilities in Python, data visualization, and machine learning.
          </p>
          <div className="cta-buttons animate-fade-in-delay-3">
            <button
              onClick={() => scrollToSection('projects')}
              className="btn btn-primary"
            >
              View Projects
            </button>
            <button
              onClick={() => scrollToSection('contact')}
              className="btn btn-secondary"
            >
              Get In Touch
            </button>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="section about">
        <div className="container">
          <div className="section-title">
            <h2>About Me</h2>
            <div className="section-divider"></div>
          </div>
          <div className="about-grid">
            <div className="about-text">
              <h3>Passionate Software Engineering Student</h3>
              <p>
                Currently pursuing BS Software Engineering at UOL Lahore with a CGPA of 3.4/4.00. 
                I specialize in full-stack web development while transitioning into data science and machine learning. 
                My academic journey combines strong programming foundations with practical project experience in both web technologies and AI applications.
              </p>
              <ul className="features">
                <li>BS Software Engineering student (2022-2026)</li>
                <li>Full-stack web development expertise</li>
                <li>Data science and machine learning experience</li>
                <li>Certified in Web Development, Python, and UI/UX Design</li>
              </ul>
            </div>
            <div className="expertise-box">
              <h4>Academic Excellence</h4>
              <div className="skill-bars">
                <div className="skill-bar">
                  <span className="skill-name">Web Development</span>
                  <div className="skill-level">
                    {[1,2,3,4,5].map(i => (
                      <div key={i} className="skill-dot"></div>
                    ))}
                  </div>
                </div>
                <div className="skill-bar">
                  <span className="skill-name">Data Science</span>
                  <div className="skill-level">
                    {[1,2,3,4].map(i => (
                      <div key={i} className="skill-dot"></div>
                    ))}
                    <div className="skill-dot empty"></div>
                  </div>
                </div>
                <div className="skill-bar">
                  <span className="skill-name">Machine Learning</span>
                  <div className="skill-level">
                    {[1,2,3,4].map(i => (
                      <div key={i} className="skill-dot"></div>
                    ))}
                    <div className="skill-dot empty"></div>
                  </div>
                </div>
                <div className="skill-bar">
                  <span className="skill-name">Problem Solving</span>
                  <div className="skill-level">
                    {[1,2,3,4,5].map(i => (
                      <div key={i} className="skill-dot"></div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="section skills">
        <div className="container">
          <div className="section-title">
            <h2>Technical Skills</h2>
            <div className="section-divider"></div>
          </div>
          <div className="skills-grid">
            {Object.entries(skills).map(([category, skillList]) => (
              <div key={category} className="skill-card">
                <h3>{category}</h3>
                <ul className="skill-list">
                  {skillList.map((skill, index) => (
                    <li key={index}>{skill}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="section projects">
        <div className="container">
          <div className="section-title">
            <h2>Featured Projects</h2>
            <div className="section-divider"></div>
          </div>
          <div className="projects-grid">
            {projects.map((project, index) => (
              <div key={index} className="project-card">
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                
                <div className="features-list">
                  <h4>Key Features:</h4>
                  <div className="features-grid">
                    {project.features.map((feature, idx) => (
                      <div key={idx} className="feature-item">
                        {feature}
                      </div>
                    ))}
                  </div>
                </div>

                <div className="tech-tags">
                  {project.tech.map((tech, idx) => (
                    <span key={idx} className="tech-tag">
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="project-links">
                  <a
                    href={project.demo}
                    className="link-primary"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Live Demo
                  </a>
                  <a
                    href={project.github}
                    className="link-secondary"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    View Code
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="section contact">
        <div className="contact-content">
          <h2>Let's Build Something Amazing</h2>
          <p>
            Ready to transform your business with intelligent automation and cutting-edge development?
          </p>
          <div className="contact-grid">
            <div className="contact-item">
              <div className="contact-icon">
                <span>📧</span>
              </div>
              <h3>Email</h3>
              <p>
                <a href={`mailto:${contactInfo.email}`}>
                  {contactInfo.email}
                </a>
              </p>
            </div>
            <div className="contact-item">
              <div className="contact-icon">
                <span>📱</span>
              </div>
              <h3>Phone</h3>
              <p>
                <a href={`tel:${contactInfo.phone}`}>
                  {contactInfo.phone}
                </a>
              </p>
            </div>
            <div className="contact-item">
              <div className="contact-icon">
                <span>💼</span>
              </div>
              <h3>LinkedIn</h3>
              <p>
                <a href={contactInfo.linkedin} target="_blank" rel="noopener noreferrer">
                  Connect professionally
                </a>
              </p>
            </div>
            <div className="contact-item">
              <div className="contact-icon">
                <span>🐙</span>
              </div>
              <h3>GitHub</h3>
              <p>
                <a href={contactInfo.github} target="_blank" rel="noopener noreferrer">
                  View my code
                </a>
              </p>
            </div>
            <div className="contact-item">
              <div className="contact-icon">
                <span>📍</span>
              </div>
              <h3>Location</h3>
              <p>{contactInfo.location}</p>
            </div>
          </div>
          <button 
            onClick={() => window.location.href = `mailto:${contactInfo.email}`}
            className="btn btn-primary"
          >
            Start a Conversation
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="container">
          <p>
            © 2024 Samreen Ajmal - Software Engineering Student & Full-Stack Developer. Building innovative solutions through technology.
          </p>
        </div>
      </footer>

      {/* Mobile Menu Styles */}
      <style jsx>{`
        .mobile-dropdown {
          position: absolute;
          top: 100%;
          left: 0;
          right: 0;
          background: white;
          box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
          display: flex;
          flex-direction: column;
          padding: 20px;
          gap: 15px;
        }

        .mobile-dropdown button {
          background: none;
          border: none;
          color: #666;
          font-weight: 500;
          cursor: pointer;
          transition: color 0.3s ease;
          text-transform: capitalize;
          font-size: 16px;
          padding: 10px;
          text-align: left;
        }

        .mobile-dropdown button:hover,
        .mobile-dropdown button.active {
          color: #3b82f6;
        }

        @media (min-width: 769px) {
          .mobile-menu {
            display: none !important;
          }
          
          .mobile-dropdown {
            display: none !important;
          }
        }

        @media (max-width: 768px) {
          .nav-links {
            display: none !important;
          }
          
          .mobile-menu {
            display: flex !important;
          }
        }
      `}</style>
    </div>
  );
};

export default Portfolio;