import { useEffect, useState } from 'react'

const navItems = ['Home', 'About', 'Skills', 'Projects', 'Experience', 'Contact']
const currentYear = new Date().getFullYear()

const skills = [
  {
    title: 'Frontend Development',
    icon: 'code',
    items: [
      'HTML',
      'CSS',
      'Bootstrap',
      'Tailwind CSS',
      'JavaScript',
      'TypeScript',
      'React',
      'Redux',
      'Next.js',
      'Material UI',
      'React Query',
      'Axios',
      'Framer Motion',
      'WordPress',
      'REST APIs',
      'Responsive Web Design',
      'API Integration',
      'JWT Authentication',
    ],
  },
  {
    title: 'Backend Development',
    icon: 'server',
    items: [
      'Node.js',
      'Express.js',
      'NestJS',
      'Python',
      'Django',
      'REST APIs',
      'JWT Authentication',
      'Next.js API Routes',
      'Socket.io',
      'API Integration',
      'WordPress CMS',
      'Server-Side Development',
    ],
  },
  {
    title: 'Cloud & DevOps',
    icon: 'cloud',
    items: [
      'AWS',
      'Docker',
      'CI/CD',
      'Git',
      'GitHub',
      'Postman',
      'Swagger',
      'Vercel',
      'Linux',
      'Server Management',
      'GitHub Actions',
      'Netlify',
    ],
  },
  {
    title: 'Databases',
    icon: 'database',
    items: [
      'PostgreSQL',
      'MongoDB',
      'MySQL',
      'Redis',
      'Database Design',
      'Database Management',
      'ORM',
      'Prisma',
      'Mongoose',
    ],
  },
  {
    title: 'AI & ML',
    icon: 'brain',
    items: [
      'OpenAI',
      'TensorFlow',
      'PyTorch',
      'Hugging Face',
      'Google Cloud AI',
      'Generative AI',
      'Prompt Engineering',
      'LLM Integration',
      'AI Chatbot Development',
      'Machine Learning',
      'Deep Learning',
      'AI Automation',
    ],
  },
  {
    title: 'Best Practices',
    icon: 'shield',
    items: [
      'Clean Code',
      'Scalable Architecture',
      'Performance Optimization',
      'Web Security',
      'Code Reusability',
      'Responsive Design',
      'Testing',
      'SEO Best Practices',
    ],
  },
]

const projects = [
  {
    tag: 'Web Application',
    title: 'JKD Pakistan',
    text: 'Designed and developed the complete digital platform for JKD Pakistan, including a responsive website, Student Dashboard, and Admin Management System. The platform streamlined organizational operations, improved user engagement, and delivered a scalable, secure, and modern digital experience for both administrators and students.',
    image: '/project-jkd.png',
    link: 'https://www.jkdpakistan.org/',
    color: '#06b6f0',
  },
  {
    tag: 'Saas Platform',
    title: 'Gym Management System',
    text: 'Developed and contributed to a web-based Gym Management System focused on streamlining memberships, attendance tracking, and daily gym operations through a centralized dashboard. The solution improved operational efficiency, reduced administrative workload, and provided an intuitive experience for both staff and gym members.',
    image: '/project-gym.png',
    link: 'https://gym-management-system-qog2.vercel.app/login',
    color: '#10d87f',
  },
  {
    tag: 'Saas Platform',
    title: 'School Management System',
    text: 'Developed and contributed to a web-based School Management System designed to simplify academic and administrative operations. The platform included student record management, attendance tracking, certificate generation, and WhatsApp-based notifications through an intuitive dashboard, improving communication and operational efficiency for administrators, teachers, and students.',
    image: '/project-school.png',
    link: 'https://school-management-system-sand-seven.vercel.app/login',
    color: '#f139bb',
  },
  {
    tag: 'Investment Management Platform',
    title: 'Apex App',
    text: 'Developed and contributed to a digital investment platform designed to help users manage investments, track transactions, and monitor returns through a secure and reliable system. The platform focused on simplifying investment management with a user-friendly experience, transparent financial tracking, and scalable architecture to support modern digital investment operations.',
    image: '/project-apex.png',
    link: 'https://admin.getapextoken.com/login',
    color: '#ff5036',
  },
]

const timeline = [
  {
    period: 'Dec 2025 - Present',
    role: 'Chief Technology Officer',
    company: 'Encova Solutions Private Limited',
    text: 'Leading technology strategy, architecture decisions, engineering delivery, client solutions, and product quality.',
  },
  {
    period: 'Dec 2024 - May 2025',
    role: 'Senior Full Stack Developer',
    company: 'Encoder Bytes Private Limited',
    text: 'Built modern web applications and backend systems with reusable architecture and dependable delivery practices.',
  },
]

function App() {
  const [activeSection, setActiveSection] = useState('home')
  const [projectStart, setProjectStart] = useState(0)

  const visibleProjects = projects.map((_, index) => projects[(projectStart + index) % projects.length]).slice(0, 3)

  const showPreviousProjects = () => {
    setProjectStart((current) => (current - 1 + projects.length) % projects.length)
  }

  const showNextProjects = () => {
    setProjectStart((current) => (current + 1) % projects.length)
  }

  useEffect(() => {
    const sections = navItems.map((item) => document.getElementById(item.toLowerCase()))

    const updateActiveSection = () => {
      const activationLine = Math.min(window.innerHeight * 0.42, 340)
      const current = sections.reduce((active, section) => {
        if (!section) return active
        const box = section.getBoundingClientRect()
        return box.top <= activationLine ? section.id : active
      }, 'home')

      setActiveSection(current)
    }

    updateActiveSection()
    window.addEventListener('scroll', updateActiveSection, { passive: true })
    window.addEventListener('resize', updateActiveSection)

    return () => {
      window.removeEventListener('scroll', updateActiveSection)
      window.removeEventListener('resize', updateActiveSection)
    }
  }, [])

  return (
    <main className="portfolio-shell">
      <nav className="nav">
        <a className="brand" href="#home" aria-label="Abdul Samad home">
          <span>AS</span>
          Abdul Samad
        </a>
        <div className="nav-links">
          {navItems.map((item) => {
            const sectionId = item.toLowerCase()

            return (
              <a
                className={activeSection === sectionId ? 'active' : ''}
                aria-current={activeSection === sectionId ? 'page' : undefined}
                key={item}
                href={`#${sectionId}`}
              >
                {item}
              </a>
            )
          })}
        </div>
      </nav>

      <section className="hero section" id="home">
        <div className="hero-glow hero-glow-left" />
        <div className="hero-glow hero-glow-right" />
        <p className="pill">Software Engineer & Tech Leader</p>
        <h1>
          Hi, I'm <span>Abdul Samad</span>
        </h1>
        <p className="hero-copy">
          CTO at <strong>Encova Solutions</strong> and Full Stack Engineer crafting
          reliable digital products, scalable platforms, and elegant user experiences.
        </p>
        <div className="hero-actions">
          <a href="#projects" className="primary-button">View My Work</a>
          <a href="#contact" className="secondary-button">Get In Touch</a>
        </div>
      </section>

      <section className="section content-section" id="about">
        <SectionTitle title="About Me" subtitle="Passionate about technology, leadership, and innovation" />
        <div className="about-grid">
          <article className="portrait-card">
            <img src="/abdul-samad.jpeg" alt="Abdul Samad" />
          </article>
          <div className="about-content">
            <article className="story-card">
              <h3>My Journey</h3>
              <p>
                I'm Abdul Samad, a full stack developer and CTO at Encova Solutions,
                with 4+ years of experience building modern, scalable digital products.
                My work combines hands-on engineering with technical leadership, helping
                businesses move from rough ideas to reliable web applications, dashboards,
                automation systems, and SaaS platforms.
              </p>
              <p>
                I specialize in full stack development across frontend interfaces,
                backend APIs, databases, integrations, and deployment workflows. At
                Encova Solutions, I lead product architecture, guide development teams,
                review technical decisions, and make sure every solution is practical,
                maintainable, and ready for real business use.
              </p>
              <p>
                Whether it is a custom business portal, e-commerce platform, CRM,
                booking system, or internal operations tool, I focus on clean execution,
                clear communication, and software that feels polished for both clients
                and end users.
              </p>
            </article>
          </div>
        </div>
      </section>

      <section className="section content-section" id="skills">
        <SectionTitle title="Technical Skills" subtitle="Technologies and tools I work with to build amazing products" />
        <div className="skills-grid">
          {skills.map((skill) => (
            <article className="skill-card" key={skill.title}>
              <span className="skill-icon">
                <SkillIcon name={skill.icon} />
              </span>
              <h3>{skill.title}</h3>
              <div className="skill-pills">
                {skill.items.map((item) => <span key={item}>{item}</span>)}
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="section content-section" id="projects">
        <SectionTitle title="Featured Projects" subtitle="Some of the products I've built and contributed to" />
        <div className="projects-grid">
          {visibleProjects.map((project) => (
            <article className="project-card" key={project.title} style={{ '--accent': project.color }}>
              <img className="project-image" src={project.image} alt={`${project.title} preview`} />
              <div className="project-content">
                <span className="project-tag">{project.tag}</span>
                <h3>{project.title}</h3>
                <p>{project.text}</p>
              </div>
              <a className="project-live-link" href={project.link} target="_blank" rel="noreferrer">
                View Live Project
                <span aria-hidden="true">&rarr;</span>
              </a>
            </article>
          ))}
        </div>
        <div className="project-controls" aria-label="Project carousel controls">
          <button type="button" onClick={showPreviousProjects}>Previous</button>
          <button type="button" onClick={showNextProjects}>Next</button>
        </div>
      </section>

      <section className="section content-section" id="experience">
        <SectionTitle title="Experience" subtitle="My professional journey and achievements" />
        <div className="timeline">
          {timeline.map((item) => (
            <article className="timeline-card" key={`${item.period}-${item.role}`}>
              <div className="timeline-head">
                <span>{item.period}</span>
                <div>
                  <h3>{item.role}</h3>
                  <p>{item.company}</p>
                </div>
              </div>
              <p>{item.text}</p>
              {item.wins?.length > 0 && (
                <div className="wins">
                  {item.wins.map((win) => <span key={win}>{win}</span>)}
                </div>
              )}
            </article>
          ))}
        </div>
      </section>

      <section className="section content-section contact-section" id="contact">
        <SectionTitle title="Get in Touch" subtitle="Let's discuss your project or just have a chat" />
        <div className="contact-grid">
          <article className="contact-info">
            <h3>Contact Information</h3>
            <ContactLine icon="mail" title="Email" text="abdulsamad@encovasolutions.com" />
            <ContactLine icon="phone" title="Phone" text="+92 348 9822281" />
            <ContactLine icon="location" title="Location" text="Peshawar, Pakistan" />
            <div className="socials" aria-label="Social links">
              <a
                href="https://www.linkedin.com/in/abdul-samad-912882284/"
                aria-label="LinkedIn"
                target="_blank"
                rel="noreferrer"
              >
                <SocialIcon name="linkedin" />
              </a>
              <a
                href="https://github.com/abdul-samad-91"
                aria-label="GitHub"
                target="_blank"
                rel="noreferrer"
              >
                <SocialIcon name="github" />
              </a>
            </div>
          </article>
          <form className="contact-form">
            <h3>Send Me a Message</h3>
            <label>
              Your Name
              <input type="text" placeholder="John Doe" />
            </label>
            <label>
              Your Email
              <input type="email" placeholder="john@example.com" />
            </label>
            <label>
              Subject
              <input type="text" placeholder="Project Inquiry" />
            </label>
            <label>
              Message
              <textarea placeholder="Tell me about your project..." rows="5" />
            </label>
            <button type="button">Send Message</button>
          </form>
        </div>
      </section>

      <footer>
        <p>&copy; {currentYear} Abdul Samad. All rights reserved.</p>
      </footer>
    </main>
  )
}

function SectionTitle({ title, subtitle }) {
  return (
    <div className="section-title">
      <h2>{title}</h2>
      <p>{subtitle}</p>
    </div>
  )
}

function ContactLine({ icon, title, text }) {
  return (
    <div className="contact-line">
      <span>
        <ContactIcon name={icon} />
      </span>
      <div>
        <strong>{title}</strong>
        <p>{text}</p>
      </div>
    </div>
  )
}

function ContactIcon({ name }) {
  const icons = {
    mail: (
      <>
        <rect width="18" height="14" x="3" y="5" rx="2" />
        <path d="m3 7 9 6 9-6" />
      </>
    ),
    phone: (
      <path d="M22 16.9v3a2 2 0 0 1-2.18 2A19.8 19.8 0 0 1 11.2 18.8 19.5 19.5 0 0 1 5.2 12.8 19.8 19.8 0 0 1 2.1 4.18 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.72c.13.96.35 1.89.66 2.77a2 2 0 0 1-.45 2.11L8 9.9a16 16 0 0 0 6.1 6.1l1.3-1.31a2 2 0 0 1 2.11-.45c.88.31 1.81.53 2.77.66A2 2 0 0 1 22 16.9Z" />
    ),
    location: (
      <>
        <path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" />
        <circle cx="12" cy="10" r="3" />
      </>
    ),
  }

  return (
    <svg aria-hidden="true" fill="none" viewBox="0 0 24 24">
      <g stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2">
        {icons[name]}
      </g>
    </svg>
  )
}

function SocialIcon({ name }) {
  const icons = {
    linkedin: (
      <>
        <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6Z" />
        <rect width="4" height="12" x="2" y="9" />
        <circle cx="4" cy="4" r="2" />
      </>
    ),
    github: (
      <path d="M15 22v-3.5a3.3 3.3 0 0 0-.9-2.6c3 0 6.1-1.5 6.1-6.6a5.1 5.1 0 0 0-1.4-3.6 4.8 4.8 0 0 0-.1-3.6s-1.1-.4-3.7 1.4a12.8 12.8 0 0 0-6.8 0C5.6 1.2 4.5 1.6 4.5 1.6a4.8 4.8 0 0 0-.1 3.6A5.1 5.1 0 0 0 3 8.8c0 5.1 3.1 6.6 6.1 6.6a3 3 0 0 0-.8 1.9c-.8.4-2.8 1-4-1.1 0 0-.7-1.3-2.1-1.4 0 0-1.3 0-.1.8 0 0 .9.4 1.5 1.9 0 0 .8 2.5 4.7 1.7V22" />
    ),
  }

  return (
    <svg aria-hidden="true" fill="none" viewBox="0 0 24 24">
      <g stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2">
        {icons[name]}
      </g>
    </svg>
  )
}

function SkillIcon({ name }) {
  const icons = {
    code: (
      <path d="m9 18-6-6 6-6M15 6l6 6-6 6" />
    ),
    server: (
      <>
        <rect width="18" height="7" x="3" y="3" rx="2" />
        <rect width="18" height="7" x="3" y="14" rx="2" />
        <path d="M7 7h.01M7 18h.01M11 7h6M11 18h6" />
      </>
    ),
    cloud: (
      <path d="M17.5 19H8a5 5 0 1 1 1.1-9.88 7 7 0 0 1 13.4 2.8A3.8 3.8 0 0 1 17.5 19Z" />
    ),
    database: (
      <>
        <ellipse cx="12" cy="5" rx="8" ry="3" />
        <path d="M4 5v6c0 1.66 3.58 3 8 3s8-1.34 8-3V5" />
        <path d="M4 11v6c0 1.66 3.58 3 8 3s8-1.34 8-3v-6" />
      </>
    ),
    brain: (
      <path d="M8.5 14.5A3.5 3.5 0 1 1 8 7.54 3.5 3.5 0 0 1 15.5 6 3.5 3.5 0 1 1 16 13h-1v3.5a2.5 2.5 0 0 1-5 0V13H8.5Z" />
    ),
    shield: (
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z" />
    ),
  }

  return (
    <svg aria-hidden="true" fill="none" viewBox="0 0 24 24">
      <g stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2">
        {icons[name]}
      </g>
    </svg>
  )
}

export default App
