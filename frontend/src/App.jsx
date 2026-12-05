
import { useState, useEffect } from "react";
import {
  ArrowDown,
  ArrowUpRight,
  BrainCircuit,
  Code2,
  Database,
  GraduationCap,
  Mail,
  MapPin,
  Menu,
  X,
  Send,
  BriefcaseBusiness,
  LayoutDashboard,
  FolderKanban,
  MessageSquare,
  Plus,
  Trash2,
  ExternalLink,
  LogOut,
  Globe,
  Cpu,
  Network,
  Sparkles,
  ShieldCheck,
} from "lucide-react";

import {
  FaGithub,
  FaLinkedin,
  FaInstagram,
  FaWhatsapp,
} from "react-icons/fa";

import "./index.css";

const initialProjects = [
  {
    id: 1,
    title: "Real Estate Price Prediction",
    category: "Machine Learning",
    image:
      "https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=1400&q=90",
    description:
      "A machine learning project focused on predicting real estate property prices and discovering useful patterns from property-related data.",
    technologies: "Python, Machine Learning, Data Analysis",
    github:
      "https://github.com/pratimaasapkota/Real-Estate-Property-Price-Prediction-and-Pattern-Mining",
  },
  {
    id: 2,
    title: "Cartoonify Image",
    category: "Deep Learning",
    image:
      "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=1400&q=90",
    description:
      "An image processing project that transforms ordinary photographs into cartoon-style images using Neural Style Transfer.",
    technologies: "Python, Deep Learning, Image Processing",
    github: "",
  },
  {
    id: 3,
    title: "Smart Bus System",
    category: "Smart Transportation",
    image:
      "https://images.unsplash.com/photo-1570125909232-eb263c188f7e?auto=format&fit=crop&w=1400&q=90",
    description:
      "A smart transportation project focused on estimating bus arrival times and improving public transportation information.",
    technologies: "Software Development, ETA Prediction",
    github: "",
  },
  {
    id: 4,
    title: "Crop Recommendation and Soil Prediction",
    category: "Machine Learning",
    image:
      "https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1400&q=90",
    description:
      "An agriculture-focused machine learning project that uses soil-related input features to support crop recommendation and prediction.",
    technologies: "Python, Machine Learning, Data Analysis",
    github:
      "https://github.com/pratimaasapkota/Crop-Recommendation-Soil-Prediction-System-using-Machine-Learning",
  },
];

const initialSkills = [
  {
    category: "Programming & Development",
    items: ["C", "C++", "Python", "JavaScript", "HTML", "CSS", "React"],
  },
  {
    category: "Backend & Database",
    items: [
      "Node.js",
      "Express.js",
      "REST API",
      "MySQL",
      "PostgreSQL",
      "MongoDB",
    ],
  },
  {
    category: "AI, Data & Tools",
    items: [
      "Machine Learning",
      "Data Analysis",
      "Pandas",
      "NumPy",
      "Git",
      "GitHub",
    ],
  },
];

const initialBlogs = [
  {
    id: 1,
    title: "My Journey in Computer Engineering",
    category: "Engineering",
    description:
      "Reflections on learning, problem-solving, and growing through the challenges of computer engineering.",
  },
  {
    id: 2,
    title: "Exploring Artificial Intelligence",
    category: "Artificial Intelligence",
    description:
      "Understanding intelligent systems, machine learning concepts, and the practical applications of AI.",
  },
  {
    id: 3,
    title: "Learning by Building Projects",
    category: "Software Development",
    description:
      "How practical projects, experimentation, and continuous learning shape the journey of an engineer.",
  },
];

const initialEducation = [
  {
    degree: "Bachelor in Computer Engineering",
    institution:
      "Kathford International College of Engineering and Management",
    period: "Final Year",
  },
];

function readStorage(key, fallback) {
  try {
    const value = localStorage.getItem(key);
    return value ? JSON.parse(value) : fallback;
  } catch {
    return fallback;
  }
}

function saveStorage(key, value) {
  localStorage.setItem(key, JSON.stringify(value));
}

function SocialLinks() {
  return (
    <div className="social-links">
      <a
        href="https://github.com/pratimaasapkota"
        target="_blank"
        rel="noreferrer"
        aria-label="GitHub"
      >
        <FaGithub />
      </a>

      <a
        href="https://www.linkedin.com/in/pratima-sapkota-55836727b"
        target="_blank"
        rel="noreferrer"
        aria-label="LinkedIn"
      >
        <FaLinkedin />
      </a>

      <a
        href="https://www.instagram.com/pratimasapkota__"
        target="_blank"
        rel="noreferrer"
        aria-label="Instagram"
      >
        <FaInstagram />
      </a>
    </div>
  );
}

function Header({ isAdmin = false }) {
  const [menuOpen, setMenuOpen] = useState(false);

  const links = [
    ["Home", "#home"],
    ["About", "#about"],
    ["Skills", "#skills"],
    ["Education", "#education"],
    ["Projects", "#projects"],
    ["Blogs", "#blogs"],
    ["Contact", "#contact"],
  ];

  return (
    <header className="site-header">
      <a className="brand" href={isAdmin ? "/" : "#home"}>
        <span className="brand-mark">P.</span>
        <span className="brand-copy">
          <strong>Pratima Sapkota</strong>
          <small>COMPUTER ENGINEER</small>
        </span>
      </a>

      {isAdmin ? (
        <a className="back-home" href="/">
          <ArrowUpRight size={17} /> Visit Website
        </a>
      ) : (
        <>
          <button
            className="menu-toggle"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle navigation"
          >
            {menuOpen ? <X /> : <Menu />}
          </button>

          <nav className={menuOpen ? "nav-links open" : "nav-links"}>
            {links.map(([label, href]) => (
              <a key={label} href={href} onClick={() => setMenuOpen(false)}>
                {label}
              </a>
            ))}

            <a className="nav-admin" href="/admin">
              Admin <ArrowUpRight size={14} />
            </a>
          </nav>
        </>
      )}
    </header>
  );
}

function SectionHeading({ eyebrow, title, description }) {
  return (
    <div className="section-heading">
      <span className="eyebrow">{eyebrow}</span>
      <h2>{title}</h2>
      {description && <p>{description}</p>}
    </div>
  );
}

function EngineeringIllustration() {
  return (
    <div className="engineering-art">
      <div className="engineering-orbit orbit-one" />
      <div className="engineering-orbit orbit-two" />

      <div className="engineering-core">
        <div className="engineering-window">
          <div className="engineering-window-top">
            <i />
            <i />
            <i />
          </div>

          <div className="engineering-code">
            <span className="code-purple">const</span>{" "}
            <span className="code-blue">engineer</span> = {"{"}
            <br />
            <span className="code-indent"> creativity:</span>{" "}
            <span className="code-green">true</span>,
            <br />
            <span className="code-indent"> curiosity:</span>{" "}
            <span className="code-green">true</span>,
            <br />
            <span className="code-indent"> learning:</span>{" "}
            <span className="code-green">"always"</span>
            <br />
            {"}"};
          </div>
        </div>

        <div className="engineering-chip chip-one">
          <Cpu size={20} />
        </div>
        <div className="engineering-chip chip-two">
          <Network size={20} />
        </div>
        <div className="engineering-chip chip-three">
          <BrainCircuit size={20} />
        </div>
      </div>

      <div className="engineering-caption">
        <Sparkles size={16} />
        <span>Engineer in progress</span>
      </div>
    </div>
  );
}

function HomePage() {
  const [projects, setProjects] = useState(() =>
    readStorage("portfolio_projects", initialProjects)
  );

  const [skills] = useState(() =>
    readStorage("portfolio_skills", initialSkills)
  );

  const [blogs] = useState(() =>
    readStorage("portfolio_blogs", initialBlogs)
  );

  const [education] = useState(() =>
    readStorage("portfolio_education", initialEducation)
  );

  const [profile] = useState(() =>
    readStorage("portfolio_profile", {
      name: "Pratima Sapkota",
      role: "Computer Engineer",
      email: "pratimasapkota66@gmail.com",
      location: "Nepal",
    })
  );

  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [formStatus, setFormStatus] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleContact = async (event) => {
    event.preventDefault();

    setIsSubmitting(true);
    setFormStatus("");

    try {
      const response = await fetch("http://localhost:8787/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(form),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || "Failed to send message.");
      }

      setForm({
        name: "",
        email: "",
        subject: "",
        message: "",
      });

      setFormStatus("Thank you! Your message has been sent successfully.");
    } catch (error) {
      console.error("Contact form error:", error);
      setFormStatus(
        error.message || "Unable to send your message. Please try again."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      <Header />

      <main>
        {/* HERO */}
        <section className="hero section-container" id="home">
          <div className="hero-content">
            <div className="hero-intro">
              <span className="hero-hello">HI, IT'S</span>
              <span className="hero-name">Pratima.</span>
            </div>

            <h1 className="hero-greeting">
              I am a <span>Computer Engineer</span>
            </h1>

            <h2 className="hero-role">
    I love designing, developing &amp;
    <br />
    <span className="animated-role">
      <span className="role-word">problem-solving.</span>
      <span className="role-word">creative thinking.</span>
      <span className="role-word">building solutions.</span>
      <span className="role-word">engineering ideas.</span>
    </span>
  </h2>

            <p className="hero-description">
              I enjoy designing, developing, and solving real-world problems
              through technology. I am passionate about software development,
              artificial intelligence, and continuous learning.
            </p>

            <div className="hero-actions">
              <a href="#projects" className="primary-button">
                Explore My Work <ArrowUpRight size={17} />
              </a>

              <a href="#contact" className="secondary-button">
                Contact Me <Mail size={17} />
              </a>
            </div>

            <SocialLinks />

            <div className="hero-location">
              <MapPin size={15} /> Based in {profile.location}
            </div>
          </div>

          <div className="hero-visual">
            <div className="hero-image-frame">
              <img
                src="/images/pratima.webp"
                alt="Pratima Sapkota"
                onError={(event) => {
                  event.currentTarget.style.display = "none";
                  event.currentTarget.parentElement.classList.add(
                    "image-fallback"
                  );
                }}
              />
              <div className="image-initial">P.</div>
            </div>

            <div className="hero-decoration" />
          </div>

          <a className="scroll-indicator" href="#about">
            <ArrowDown size={17} /> Scroll to explore
          </a>
        </section>

        {/* ABOUT */}
        <section className="section section-light" id="about">
          <div className="section-container">
            <SectionHeading
              eyebrow="GET TO KNOW ME"
              title="About Me"
              description="A little introduction about my background and interests."
            />

            <div className="about-grid">
              <div className="about-symbol">
                <EngineeringIllustration />
              </div>

              <div className="about-content">
                <h3>Turning Ideas into Intelligent Solutions.</h3>

                <p>
                  I am a final-year Computer Engineering student at Kathford
                  International College of Engineering and Management, Nepal.
*                  My interests include software development, artificial
                  intelligence, machine learning, and data-driven solutions.
                </p>

                <p>
                  I believe in learning by building. Through academic and
                  personal projects, I am continuously improving my technical
                  skills, exploring new technologies, and developing practical
                  solutions.
                </p>

                <div className="about-facts">
                  <div>
                    <GraduationCap />
                    <span>Computer Engineering</span>
                  </div>

                  <div>
                    <Globe />
                    <span>Nepal</span>
                  </div>

                  <div>
                    <BriefcaseBusiness />
                    <span>Technology &amp; Development</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SKILLS */}
        <section className="section" id="skills">
          <div className="section-container">
            <SectionHeading
              eyebrow="WHAT I WORK WITH"
              title="Technical Skills"
              description="Technologies and tools I have been learning and working with."
            />

            <div className="skills-grid">
              {skills.map((group, index) => {
                const icons = [
                  <Code2 key="code" />,
                  <Database key="database" />,
                  <BrainCircuit key="brain" />,
                ];

                return (
                  <article className="skill-card" key={group.category}>
                    <div className="skill-icon">
                      {icons[index % icons.length]}
                    </div>

                    <h3>{group.category}</h3>

                    <div className="skill-tags">
                      {group.items.map((skill) => (
                        <span key={skill}>{skill}</span>
                      ))}
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* EDUCATION */}
        <section className="section section-light" id="education">
          <div className="section-container">
            <SectionHeading
              eyebrow="MY ACADEMIC BACKGROUND"
              title="Education"
              description="My academic journey in engineering and technology."
            />

            <div className="education-list">
              {education.map((item, index) => (
                <article className="education-card" key={index}>
                  <div className="education-icon">
                    <GraduationCap size={26} />
                  </div>

                  <div>
                    <span className="eyebrow">{item.period}</span>
                    <h3>{item.degree}</h3>
                    <p>{item.institution}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* PROJECTS */}
        <section className="section" id="projects">
          <div className="section-container projects-container">
            <SectionHeading
              eyebrow="SELECTED WORK"
              title="Projects"
              description="Some of the academic and practical projects I have worked on."
            />

            <div className="projects-grid">
              {projects.map((project, index) => (
                <article className="project-card" key={project.id}>
                  <div className={`project-visual project-visual-${index % 4}`}>
                    <img
                      src={project.image}
                      alt={`${project.title} project preview`}
                      loading="lazy"
                    />

                    <span className="project-number">
                      {String(index + 1).padStart(2, "0")}
                    </span>

                    <span className="project-image-category">
                      {project.category}
                    </span>
                  </div>

                  <div className="project-info">
                    <span className="project-category">
                      {project.category}
                    </span>

                    <h3>{project.title}</h3>
                    <p>{project.description}</p>

                    <div className="project-tech">
                      {project.technologies}
                    </div>

                    {project.github && (
                      <a
                        className="project-link"
                        href={project.github}
                        target="_blank"
                        rel="noreferrer"
                      >
                        View on GitHub <ArrowUpRight size={16} />
                      </a>
                    )}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* BLOGS */}
        <section className="section section-light" id="blogs">
          <div className="section-container">
            <SectionHeading
              eyebrow="THOUGHTS & LEARNING"
              title="Latest Articles"
              description="Ideas, technical insights, and experiences from my engineering journey."
            />

            <div className="blogs-grid">
              {blogs.map((blog, index) => {
                const blogIcons = [
                  <Cpu key="cpu" />,
                  <BrainCircuit key="brain" />,
                  <Code2 key="code" />,
                ];

                return (
                  <article className="blog-card" key={blog.id}>
                    <div className={`blog-image blog-image-${index % 3}`}>
                      <div className="blog-visual-grid">
                        <div className="blog-visual-icon">
                          {blogIcons[index % blogIcons.length]}
                        </div>
                        <div className="blog-visual-lines">
                          <span />
                          <span />
                          <span />
                        </div>
                        <div className="blog-visual-orbit" />
                      </div>
                      <span className="blog-visual-label">
                        {blog.category}
                      </span>
                    </div>

                    <div className="blog-card-content">
                      <span className="eyebrow">{blog.category}</span>
                      <h3>{blog.title}</h3>
                      <p>{blog.description}</p>
                      <span className="blog-read">
                        Learning in progress <ArrowUpRight size={15} />
                      </span>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>
        
        {/* CONTACT */}
        <section className="section contact-section" id="contact">
          <div className="section-container">
            <SectionHeading
              eyebrow="LET'S CONNECT"
              title="Get In Touch"
              description="Have a project idea, opportunity, or question? Feel free to reach out."
            />

            <div className="contact-grid">
              <div className="contact-details">
                <h3>Let's start a conversation.</h3>

                <p>
                  I am always open to discussing technology, projects,
                  collaboration, and new opportunities.
                </p>

                <a href={`mailto:${profile.email}`} className="contact-detail">
                  <Mail /> <span>{profile.email}</span>
                </a>

                <div className="contact-detail">
                  <MapPin /> <span>{profile.location}</span>
                </div>

                <SocialLinks />
              </div>

              <form className="contact-form" onSubmit={handleContact}>
                <div className="form-row">
                  <label>
                    Your Name
                    <input
                      required
                      value={form.name}
                      onChange={(e) =>
                        setForm({ ...form, name: e.target.value })
                      }
                      placeholder="Enter your name"
                    />
                  </label>

                  <label>
                    Email Address
                    <input
                      required
                      type="email"
                      value={form.email}
                      onChange={(e) =>
                        setForm({ ...form, email: e.target.value })
                      }
                      placeholder="Enter your email"
                    />
                  </label>
                </div>

                <label>
                  Subject
                  <input
                    required
                    value={form.subject}
                    onChange={(e) =>
                      setForm({ ...form, subject: e.target.value })
                    }
                    placeholder="What is this about?"
                  />
                </label>

                <label>
                  Message
                  <textarea
                    required
                    rows="5"
                    value={form.message}
                    onChange={(e) =>
                      setForm({ ...form, message: e.target.value })
                    }
                    placeholder="Write your message..."
                  />
                </label>

                <button
                  className="primary-button submit-button"
                  type="submit"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? "Sending..." : "Send Message"}
                  <Send size={16} />
                </button>

                {formStatus && <p className="form-success">{formStatus}</p>}
              </form>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <a className="brand" href="#home">
          <span className="brand-mark">P.</span>
          <span className="brand-copy">
            <strong>Pratima Sapkota</strong>
            <small>COMPUTER ENGINEER</small>
          </span>
        </a>

        <p>
          © {new Date().getFullYear()} Pratima Sapkota. All rights reserved.
        </p>

        <a href="#home" className="footer-top">
          Back to top <ArrowUpRight size={15} />
        </a>
      </footer>

      <a
        className="whatsapp-float"
        href="https://wa.me/9779848739572"
        target="_blank"
        rel="noreferrer"
        aria-label="Chat on WhatsApp"
      >
        <FaWhatsapp />
      </a>
    </>
  );
}

/* ADMIN DASHBOARD */

function AdminPage() {
  const [activeTab, setActiveTab] = useState("Overview");

  const [token, setToken] = useState(
    () => sessionStorage.getItem("admin_token") || ""
  );

  const [loginForm, setLoginForm] = useState({
    email: "",
    password: "",
  });

  const [loginError, setLoginError] = useState("");
  const [isLoggingIn, setIsLoggingIn] = useState(false);

  const [projects, setProjects] = useState(() =>
    readStorage("portfolio_projects", initialProjects)
  );

  const [messages, setMessages] = useState([]);
  const [isMessagesLoading, setIsMessagesLoading] = useState(false);
  const [messageError, setMessageError] = useState("");

  const API_BASE_URL = "http://localhost:8787";
  const API_URL = `${API_BASE_URL}/api/contact`;

  const [selectedMessage, setSelectedMessage] = useState(null);
  const [showProjectForm, setShowProjectForm] = useState(false);

  const [projectForm, setProjectForm] = useState({
    title: "",
    category: "",
    description: "",
    technologies: "",
    github: "",
    image: "",
  });

  const handleLogin = async (event) => {
    event.preventDefault();

    setIsLoggingIn(true);
    setLoginError("");

    try {
      const response = await fetch(
        `${API_BASE_URL}/api/auth/login`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(loginForm),
        }
      );

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(result.message || "Login failed.");
      }

      sessionStorage.setItem("admin_token", result.token);
      setToken(result.token);

      setLoginForm({
        email: "",
        password: "",
      });

    } catch (error) {
      setLoginError(error.message || "Unable to login.");
    } finally {
      setIsLoggingIn(false);
    }
  };

  const handleLogout = () => {
    sessionStorage.removeItem("admin_token");
    setToken("");
    setMessages([]);
    setSelectedMessage(null);
  };

  const tabs = [
    { name: "Overview", icon: <LayoutDashboard size={18} /> },
    { name: "Projects", icon: <FolderKanban size={18} /> },
    { name: "Messages", icon: <MessageSquare size={18} /> },
  ];

  const refreshMessages = async () => {
    setIsMessagesLoading(true);
    setMessageError("");

    try {
      const response = await fetch(API_URL, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(result.message || "Failed to fetch messages.");
      }

      setMessages(result.messages || []);
    } catch (error) {
      console.error("Fetch messages error:", error);
      setMessageError(error.message || "Unable to load messages.");
    } finally {
      setIsMessagesLoading(false);
    }
  };

  useEffect(() => {
    if (token) {
      refreshMessages();
    }
  }, [token]);

  const addProject = (event) => {
    event.preventDefault();

    const newProject = {
      ...projectForm,
      id: Date.now(),
    };

    const updated = [...projects, newProject];

    setProjects(updated);
    saveStorage("portfolio_projects", updated);

    setProjectForm({
      title: "",
      category: "",
      description: "",
      technologies: "",
      github: "",
      image: "",
    });

    setShowProjectForm(false);
  };

  const deleteProject = (id) => {
    if (!window.confirm("Delete this project?")) return;

    const updated = projects.filter((project) => project.id !== id);

    setProjects(updated);
    saveStorage("portfolio_projects", updated);
  };

  const deleteMessage = async (id) => {
    if (!window.confirm("Delete this message?")) return;

    try {
      const response = await fetch(`${API_URL}/${id}`, {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(result.message || "Failed to delete message.");
      }

      setMessages((previous) =>
        previous.filter((message) => message.id !== id)
      );

      setSelectedMessage(null);
      setMessageError("");
    } catch (error) {
      console.error("Delete message error:", error);
      setMessageError(error.message || "Unable to delete message.");
    }
  };

  const replyByEmail = (message) => {
    if (!message?.email) {
      setMessageError("This message does not contain a sender email address.");
      return;
    }

    const subject = `Re: ${message.subject || "Your message"}`;
    const body =
      `Hi ${message.name || "there"},\n\n` +
      `Thank you for your message. I am replying to your inquiry.\n\n\n` +
      `--- Original Message ---\n` +
      `From: ${message.name || ""}\n` +
      `Email: ${message.email}\n` +
      `Subject: ${message.subject || ""}\n\n` +
      `${message.message || ""}`;

    // Opens Gmail compose in a new tab with the reply fields pre-filled.
    const gmailComposeUrl =
      "https://mail.google.com/mail/?view=cm&fs=1" +
      `&to=${encodeURIComponent(message.email)}` +
      `&su=${encodeURIComponent(subject)}` +
      `&body=${encodeURIComponent(body)}`;

    window.open(gmailComposeUrl, "_blank", "noopener,noreferrer");
  };

  const openMessage = async (message) => {
    // Show the message immediately; marking it read is a separate API action.
    setSelectedMessage(message);
    setMessageError("");

    if (message.read) return;

    try {
      const response = await fetch(`${API_URL}/${message.id}/read`, {
        method: "PATCH",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(result.message || "Failed to mark as read.");
      }

      const updatedMessage = {
        ...message,
        read: true,
        status: "read",
      };

      setMessages((previous) =>
        previous.map((item) =>
          item.id === message.id ? updatedMessage : item
        )
      );
      setSelectedMessage(updatedMessage);
    } catch (error) {
      console.error("Mark message as read error:", error);
      // Keep the message open so the admin can still read and reply by email.
      setMessageError(
        `Message opened, but it could not be marked as read: ${error.message}`
      );
    }
  };

  const unreadCount = messages.filter((message) => !message.read).length;

  if (!token) {
    return (
      <div className="admin-layout">
        <div className="admin-panel" style={{
          maxWidth: "430px",
          width: "90%",
          margin: "100px auto",
          padding: "35px"
        }}>
          <div style={{ textAlign: "center", marginBottom: "28px" }}>
            <ShieldCheck size={42} />
            <h2>Admin Login</h2>
            <p>Sign in to manage your portfolio.</p>
          </div>

          <form onSubmit={handleLogin}>
            <label>
              Email Address
              <input
                type="email"
                required
                value={loginForm.email}
                onChange={(e) =>
                  setLoginForm({
                    ...loginForm,
                    email: e.target.value
                  })
                }
                placeholder="Enter admin email"
              />
            </label>

            <label>
              Password
              <input
                type="password"
                required
                value={loginForm.password}
                onChange={(e) =>
                  setLoginForm({
                    ...loginForm,
                    password: e.target.value
                  })
                }
                placeholder="Enter password"
              />
            </label>

            {loginError && (
              <p className="form-success">{loginError}</p>
            )}

            <button
              className="primary-button submit-button"
              type="submit"
              disabled={isLoggingIn}
            >
              {isLoggingIn ? "Signing in..." : "Login"}
            </button>
          </form>

          <a href="/" className="back-home">
            ← Back to Website
          </a>
        </div>
      </div>
    );
  }

  return (
    <div className="admin-layout">
      <aside className="admin-sidebar">
        <a className="brand admin-brand" href="/">
          <span className="brand-mark">P.</span>
          <span className="brand-copy">
            <strong>Portfolio Admin</strong>
            <small>CONTENT MANAGEMENT</small>
          </span>
        </a>

        <div className="admin-menu-label">WORKSPACE</div>

        <nav className="admin-nav">
          {tabs.map((tab) => (
            <button
              key={tab.name}
              className={activeTab === tab.name ? "active" : ""}
              onClick={() => {
                setActiveTab(tab.name);
                setSelectedMessage(null);

                if (tab.name === "Messages") {
                  refreshMessages();
                }
              }}
            >
              {tab.icon}
              {tab.name}

              {tab.name === "Messages" && unreadCount > 0 && (
                <span className="message-count">{unreadCount}</span>
              )}
            </button>
          ))}
        </nav>

        <div className="admin-sidebar-bottom">
          <a href="/">
            <Globe size={17} /> View Website
          </a>

          <button onClick={handleLogout}>
            <LogOut size={17} /> Logout
          </button>
        </div>
      </aside>

      <main className="admin-main">
        <header className="admin-topbar">
          <div>
            <span className="eyebrow">PORTFOLIO MANAGEMENT</span>
            <h1>{activeTab}</h1>
          </div>

          <a href="/" className="admin-view-link">
            Visit Website <ExternalLink size={16} />
          </a>
        </header>

        {activeTab === "Overview" && (
          <section className="admin-content">
            <div className="admin-welcome">
              <div>
                <span className="eyebrow">YOUR WORKSPACE</span>
                <h2>Welcome to your dashboard.</h2>
                <p>Manage your portfolio content from one place.</p>
              </div>

              <LayoutDashboard size={42} />
            </div>

            <div className="admin-stats">
              <article className="admin-stat-card">
                <FolderKanban />
                <span>Total Projects</span>
                <strong>{projects.length}</strong>
              </article>

              <article className="admin-stat-card">
                <MessageSquare />
                <span>Total Messages</span>
                <strong>{messages.length}</strong>
              </article>

              <article className="admin-stat-card">
                <Mail />
                <span>Unread Messages</span>
                <strong>{unreadCount}</strong>
              </article>
            </div>

            <div className="admin-panel">
              <h3>Quick actions</h3>

              <div className="quick-actions">
                <button onClick={() => setActiveTab("Projects")}>
                  <Plus size={17} /> Manage Projects
                </button>

                <button
                  onClick={() => {
                    setActiveTab("Messages");
                    setSelectedMessage(null);
                    refreshMessages();
                  }}
                >
                  <MessageSquare size={17} /> View Messages
                </button>

                <a href="/">
                  <Globe size={17} /> Open Public Website
                </a>
              </div>
            </div>
          </section>
        )}

        {activeTab === "Projects" && (
          <section className="admin-content">
            <div className="admin-section-title">
              <div>
                <h2>Manage Projects</h2>
                <p>Add and remove projects displayed on your website.</p>
              </div>

              <button
                className="primary-button"
                onClick={() => setShowProjectForm(!showProjectForm)}
              >
                <Plus size={17} /> Add Project
              </button>
            </div>

            {showProjectForm && (
              <form
                className="admin-panel admin-project-form"
                onSubmit={addProject}
              >
                <h3>Add a new project</h3>

                <label>
                  Project Title
                  <input
                    required
                    value={projectForm.title}
                    onChange={(e) =>
                      setProjectForm({ ...projectForm, title: e.target.value })
                    }
                    placeholder="Project title"
                  />
                </label>

                <label>
                  Category
                  <input
                    required
                    value={projectForm.category}
                    onChange={(e) =>
                      setProjectForm({
                        ...projectForm,
                        category: e.target.value,
                      })
                    }
                    placeholder="e.g. Web Development"
                  />
                </label>

                <label>
                  Description
                  <textarea
                    required
                    rows="3"
                    value={projectForm.description}
                    onChange={(e) =>
                      setProjectForm({
                        ...projectForm,
                        description: e.target.value,
                      })
                    }
                    placeholder="Describe your project"
                  />
                </label>

                <label>
                  Technologies
                  <input
                    value={projectForm.technologies}
                    onChange={(e) =>
                      setProjectForm({
                        ...projectForm,
                        technologies: e.target.value,
                      })
                    }
                    placeholder="React, Node.js, PostgreSQL"
                  />
                </label>

                <label>
                  Project Image URL (optional)
                  <input
                    type="url"
                    value={projectForm.image}
                    onChange={(e) =>
                      setProjectForm({
                        ...projectForm,
                        image: e.target.value,
                      })
                    }
                    placeholder="https://..."
                  />
                </label>

                <label>
                  GitHub URL (optional)
                  <input
                    type="url"
                    value={projectForm.github}
                    onChange={(e) =>
                      setProjectForm({
                        ...projectForm,
                        github: e.target.value,
                      })
                    }
                    placeholder="https://github.com/..."
                  />
                </label>

                <div className="admin-form-actions">
                  <button className="primary-button" type="submit">
                    Save Project
                  </button>

                  <button
                    className="secondary-button"
                    type="button"
                    onClick={() => setShowProjectForm(false)}
                  >
                    Cancel
                  </button>
                </div>
              </form>
            )}

            <div className="admin-list">
              {projects.map((project) => (
                <article className="admin-list-item" key={project.id}>
                  <div className="admin-list-icon">
                    <Code2 />
                  </div>

                  <div className="admin-list-copy">
                    <h3>{project.title}</h3>
                    <p>{project.category}</p>
                  </div>

                  <button
                    className="icon-action delete-action"
                    onClick={() => deleteProject(project.id)}
                    aria-label="Delete project"
                  >
                    <Trash2 size={18} />
                  </button>
                </article>
              ))}
            </div>
          </section>
        )}

        {activeTab === "Messages" && (
          <section className="admin-content">
            <div className="admin-section-title">
              <div>
                <h2>Contact Messages</h2>
                <p>Messages submitted through your public contact form.</p>
              </div>

              <button className="secondary-button" onClick={refreshMessages}>
                Refresh
              </button>
            </div>

            {messageError && (
              <p className="form-success">{messageError}</p>
            )}

            {isMessagesLoading ? (
              <div className="admin-empty">
                <MessageSquare size={38} />
                <h3>Loading messages...</h3>
              </div>
            ) : selectedMessage ? (
              <div className="admin-panel message-detail">
                <button
                  className="text-button"
                  onClick={() => setSelectedMessage(null)}
                >
                  ← Back to messages
                </button>

                <span className="eyebrow">MESSAGE DETAILS</span>
                <h2>{selectedMessage.subject}</h2>

                <p>
                  From: <strong>{selectedMessage.name}</strong> (
                  {selectedMessage.email})
                </p>

                <p className="message-date">{selectedMessage.date}</p>

                <div className="message-body">
                  {selectedMessage.message}
                </div>

                <div className="admin-form-actions">
                  <button
                    type="button"
                    className="reply-email-button"
                    onClick={() => replyByEmail(selectedMessage)}
                  >
                    <Mail size={16} />
                    Reply with Mail
                  </button>

                  <button
                    className="secondary-button"
                    onClick={() => deleteMessage(selectedMessage.id)}
                  >
                    <Trash2 size={16} /> Delete
                  </button>
                </div>
              </div>
            ) : messages.length === 0 ? (
              <div className="admin-empty">
                <MessageSquare size={38} />
                <h3>No messages yet</h3>
                <p>
                  Messages submitted through your contact form will appear here.
                </p>
              </div>
            ) : (
              <div className="admin-list">
                {messages.map((message) => (
                  <button
                    className="admin-list-item message-item"
                    key={message.id}
                    onClick={() => openMessage(message)}
                  >
                    <div className="admin-list-icon">
                      <Mail />
                    </div>

                    <div className="admin-list-copy">
                      <h3>
                        {message.name}
                        {!message.read && <span className="unread-dot" />}
                      </h3>

                      <p>{message.subject}</p>

                      <small>
                        {message.email} · {message.date}
                      </small>
                    </div>

                    <ArrowUpRight size={19} />
                  </button>
                ))}
              </div>
            )}
          </section>
        )}
      </main>
    </div>
  );
}


export default function App() {
  const isAdmin = window.location.pathname.startsWith("/admin");

  return isAdmin ? <AdminPage /> : <HomePage />;
}