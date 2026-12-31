  "use client";
  import { useEffect, useRef, useState } from "react";
  import IconComponent from "@/components/IconComponent";
  import ExperienceProjectsModal from "./ExperienceProjectsModal";
  import {
    motion,
    useScroll,
    useSpring,
  } from "framer-motion";
  import "./Experience.scss";

  function ExperienceBentoCard({
    exp,
    index,
    isActive,
    cardRef,
    onSelect,
    onOpenProjects,
  }) {
    const formatNum = (num) => String(num + 1).padStart(2, "0");

    return (
      <div ref={cardRef} className="stack-card-slot">
        <motion.article
          className={`stack-bento-card ${isActive ? "is-active" : "is-inactive"}`}
          initial={{ opacity: 0, y: 24 }}
          animate={{
            opacity: isActive ? 1 : 0.52,
            scale: isActive ? 1 : 0.985,
            y: 0,
          }}
          whileHover={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          onClick={() => {
            if (!isActive) onSelect();
          }}
        >
          {/* Bento Card Header */}
          <div className="bento-card-header">
            <div className="bento-company-block">
              <div className="bento-icon-box">
                <IconComponent icon={exp.icon} />
              </div>
              <div className="bento-title-group">
                <div className="bento-kicker-row">
                  <span className="bento-chapter">Chapter {formatNum(index)}</span>
                  <span className={`position-badge ${exp.type}`}>
                    {exp.type === "full-time" ? "Full-Time" : "Internship"}
                  </span>
                </div>
                <h3 className="bento-company-name">{exp.company}</h3>
                <p className="bento-role-title">{exp.position}</p>
              </div>
            </div>

            <div className="bento-meta-pills">
              <span className="meta-pill period">
                <IconComponent icon="mdi:calendar-range" />
                {exp.period}
              </span>
              <span className="meta-pill location">
                <IconComponent icon="mdi:map-marker-outline" />
                {exp.location}
              </span>
            </div>
          </div>

          {/* Bento Split Body: Contributions Left | Focus & Stack Right */}
          <div className="bento-card-grid">
            <div className="bento-contributions-pane">
              <div className="pane-label">
                <IconComponent icon="mdi:check-decagram-outline" />
                <span>Key Contributions</span>
              </div>

              <ul className="responsibilities-list">
                {exp.description.map((item, idx) => (
                  <li key={idx}>
                    <IconComponent icon="mdi:check-circle" />
                    {typeof item === "object" ? (
                      <span dangerouslySetInnerHTML={{ __html: item.text }} />
                    ) : (
                      <span>{item}</span>
                    )}
                  </li>
                ))}
              </ul>

              {exp.projects && (
                <div className="timeline-project-cta">
                  <button
                    type="button"
                    className="btn-open-projects-modal"
                    onClick={() => onOpenProjects(exp)}
                  >
                    <div className="cta-left">
                      <IconComponent icon="mdi:folder-star-multiple" />
                      <div className="cta-titles">
                        <span className="main-title">
                          Key Projects &amp; Modules ({exp.projects.length})
                        </span>
                        <span className="sub-title">
                          Explore all {exp.projects.length} enterprise modules
                        </span>
                      </div>
                    </div>
                    <div className="cta-right">
                      <span className="action-pill">View Modules</span>
                      <IconComponent icon="mdi:arrow-top-right" />
                    </div>
                  </button>
                </div>
              )}
            </div>

            <div className="bento-focus-pane">
              <div className="focus-summary-box">
                <span className="focus-eyebrow">Core Focus</span>
                <h4 className="focus-heading">{exp.focusTitle}</h4>
                <p className="focus-desc">{exp.focusSummary}</p>
              </div>

              <div className="focus-tech-block">
                <span className="focus-eyebrow">Tech Stack</span>
                <div className="tech-tags-list">
                  {exp.technologies.map((tech, idx) => (
                    <span key={idx} className="timeline-tech-tag">
                      {tech.isIconify ? (
                        <IconComponent
                          icon={tech.icon}
                          className="tech-icon"
                          style={{ fontSize: "13px" }}
                        />
                      ) : (
                        <img
                          src={tech.icon}
                          alt={tech.name}
                          className="tech-icon"
                          style={{ width: "13px", height: "13px" }}
                        />
                      )}
                      {tech.name}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </motion.article>
      </div>
    );
  }

  export default function Experience() {
    const [selectedExperienceModal, setSelectedExperienceModal] = useState(null);
    const [activeIndex, setActiveIndex] = useState(0);
    const stackRef = useRef(null);
    const cardRefs = useRef([]);

    const { scrollYProgress } = useScroll({
      target: stackRef,
      offset: ["start 120px", "end end"],
    });

    const smoothProgress = useSpring(scrollYProgress, {
      stiffness: 180,
      damping: 28,
      restDelta: 0.001,
    });

    const experiences = [
      {
        company: "Moltech Solution Pvt Ltd",
        location: "Ahmedabad, Gujarat",
        period: "May 2025 – October 2026",
        position: "Frontend Web Developer (UI/UX Focus)",
        type: "full-time",
        description: [
          "Engineered responsive web interfaces and enterprise admin dashboards using <span class='tech-highlight'>React.js</span>, <span class='tech-highlight'>Next.js</span>, and <span class='tech-highlight'>PrimeReact</span>",
          "Transformed high-fidelity <span class='tech-highlight'>Figma</span> designs into pixel-perfect, accessible, and responsive components across all breakpoints",
          "Implemented fluid animations and micro-interactions with <span class='tech-highlight'>Framer Motion</span> & modern CSS to deliver engaging UI/UX",
          "Customized complex enterprise UI component systems including data tables, filter toolbars, dialog modals, and multi-step forms",
          "Structured modular, scalable <span class='tech-highlight'>SCSS</span> architectures utilizing variables, mixins, and flex/grid patterns to eliminate styling redundancy"
        ].map(item => ({ text: item, isHtml: true })),
        projects: [
          {
            title: "Order Management System",
            category: "Enterprise Platform",
            highlights: [
              "Designed and managed complex data grids, tables, filters, action controls, modals, forms, cards, dashboards, and multi-data UI layouts",
              "Customized PrimeReact components with SCSS according to enterprise requirements",
              "Implemented reusable theme and color-palette systems, variables, mixins, and shared utilities",
              "Optimized data grid column widths, text wrapping, height handling, search behavior, and alignment",
              "Executed continuous QA bug fixing, layout refinements, and screen-size testing up to laptop resolution"
            ]
          },
          {
            title: "HRMS / Human Resource Management Platform",
            category: "Enterprise HR Portal",
            highlights: [
              "Developed HR management modules using React and PrimeReact",
              "Customized data grids, frozen columns, dialogs, cards, badges, progress bars, attendance interfaces, and filters",
              "Built dynamic, data-driven UI sections, employee workflows, dashboards, and reusable patterns"
            ]
          },
          {
            title: "Matrimony Website",
            category: "Consumer Web Portal",
            highlights: [
              "Designed and developed a modern, user-friendly Matrimony UI using HTML, CSS, and SCSS",
              "Implemented reusable SCSS patterns avoiding duplicate styling across responsive layouts",
              "Enhanced typography, cards, search filters, forms, buttons, and user experience"
            ]
          },
          {
            title: "E-commerce Templates",
            category: "E-Commerce Suite",
            highlights: [
              "Developed product listings, detail pages, checkout flows, cart sections, order summaries, and profile screens",
              "Built responsive product grids, filters, cards, and shopping workflows across mobile, tablet, and desktop"
            ]
          },
          {
            title: "Business & Service Websites",
            category: "Corporate & Services",
            highlights: [
              "Created responsive service pages, technology sections, headers, footers, search interfaces, and modals",
              "Applied SCSS variables, mixins, steppers, dropdowns, and shared UI architecture"
            ]
          },
          {
            title: "Document & Email Template UI",
            category: "Templates & Communications",
            highlights: [
              "Designed structured UI layouts for document templates and email templates",
              "Maintained typographic hierarchy, tables, spacing, and strict visual fidelity"
            ]
          },
          {
            title: "Client Requirements & UI Delivery",
            category: "Client Delivery & QA",
            highlights: [
              "Translated client design specifications and Figma mockups into production-ready UI layouts",
              "Conducted end-to-end UI validation, spacing, responsiveness, and component consistency before delivery"
            ]
          }
        ],
        technologies: [
          { name: "React", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg" },
          { name: "Next.js", icon: "logos:nextjs-icon", isIconify: true },
          { name: "PrimeReact", icon: "logos:primereact", isIconify: true },
          { name: "Framer Motion", icon: "logos:framer", isIconify: true },
          { name: "SCSS", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/sass/sass-original.svg" },
          { name: "JavaScript", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg" },
          { name: "Tailwind CSS", icon: "logos:tailwindcss-icon", isIconify: true },
          { name: "AI Tools (R&D)", icon: "mdi:robot-excited-outline", isIconify: true },
          { name: "Figma", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/figma/figma-original.svg" },
          { name: "GitHub", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg" },
          { name: "Git", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg" },
          { name: "Canva", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/canva/canva-original.svg" }
        ],
        icon: "mdi:code-tags",
        focusTitle: "Enterprise UI Systems & Design Architecture",
        focusSummary: "Built scalable PrimeReact & Next.js interfaces, custom data grids, and modular SCSS design tokens across 7+ modules."
      },
      {
        company: "DIT Academy",
        location: "Ahmedabad, Gujarat",
        period: "July 2024 – October 2024",
        position: "Internship Trainee",
        type: "internship",
        description: [
          "Built responsive landing pages",
          "Strengthened HTML, CSS & JavaScript fundamentals",
          "Practiced UI implementation from Figma designs"
        ],
        technologies: [
          { name: "HTML", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg" },
          { name: "CSS", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg" },
          { name: "JavaScript", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg" },
          { name: "Figma", icon: "logos:figma-icon", isIconify: true }
        ],
        icon: "mdi:laptop",
        focusTitle: "Figma-to-Code & Responsive Foundations",
        focusSummary: "Converted visual Figma prototypes into clean semantic HTML/CSS layouts and interactive JavaScript components."
      },
      {
        company: "Hupp Technologies Pvt. Ltd.",
        location: "Ahmedabad, Gujarat",
        period: "July 2022 – August 2022",
        position: "Jr Frontend Developer",
        type: "full-time",
        description: [
          "Developed frontend sections using HTML, CSS & Bootstrap",
          "Assisted senior developers in UI development"
        ],
        technologies: [
          { name: "HTML", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg" },
          { name: "CSS", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg" },
          { name: "Bootstrap", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/bootstrap/bootstrap-original.svg" }
        ],
        icon: "mdi:office-building",
        focusTitle: "Production UI Components & Team Delivery",
        focusSummary: "Collaborated with senior engineers to ship responsive page sections and consistent Bootstrap layouts."
      },
      {
        company: "Webbrains Technologies Private Ltd.",
        location: "Vadodara, Gujarat",
        period: "August 2021 – December 2021",
        position: "Frontend Developer Intern",
        type: "internship",
        description: [
          "Worked on HTML, CSS & Bootstrap projects",
          "Built responsive web layouts",
          "Gained exposure to WordPress basics"
        ],
        technologies: [
          { name: "HTML", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg" },
          { name: "CSS", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg" },
          { name: "Bootstrap", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/bootstrap/bootstrap-original.svg" }
        ],
        icon: "mdi:office-building",
        focusTitle: "Responsive Web Layouts & CMS Basics",
        focusSummary: "Started my frontend journey crafting mobile-friendly pages with Bootstrap and exploring WordPress workflows."
      }
    ];

    useEffect(() => {
      const updateActiveFromScroll = () => {
        const viewportFocusY = window.innerHeight * 0.4;
        let closestIndex = 0;
        let closestDistance = Infinity;

        cardRefs.current.forEach((el, idx) => {
          if (!el) return;
          const rect = el.getBoundingClientRect();
          const cardCenter = rect.top + rect.height / 2;
          const distance = Math.abs(cardCenter - viewportFocusY);
          if (distance < closestDistance) {
            closestDistance = distance;
            closestIndex = idx;
          }
        });

        setActiveIndex((prev) => (prev !== closestIndex ? closestIndex : prev));
      };

      updateActiveFromScroll();
      window.addEventListener("scroll", updateActiveFromScroll, { passive: true });
      window.addEventListener("resize", updateActiveFromScroll, { passive: true });
      return () => {
        window.removeEventListener("scroll", updateActiveFromScroll);
        window.removeEventListener("resize", updateActiveFromScroll);
      };
    }, []);

    const scrollToCard = (index) => {
      setActiveIndex(index);
      const targetEl = cardRefs.current[index];
      if (targetEl) {
        const y = targetEl.getBoundingClientRect().top + window.scrollY - 105;
        window.scrollTo({ top: y, behavior: "smooth" });
      }
    };

    const formatNum = (num) => String(num + 1).padStart(2, "0");

    return (
      <section className="experience">
        <div className="container">
          <div className="section-header">
            <div className="section-badge">Professional Journey</div>
            <h2 className="section-title">
              <span className="title-gradient">Experience &amp; Expertise</span>
            </h2>
            <p className="section-subtitle">
              My journey as a frontend developer has been focused on creating 
              pixel-perfect, scalable web applications. I specialize in transforming Figma designs into production-ready 
              React components and building modern user interfaces that deliver exceptional user experiences.
            </p>
          </div>

          {/* Resume Action Banner */}
          <div className="resume-cta-banner">
            <div className="resume-cta-info">
              <h3 className="resume-cta-title">Looking for my Official Resume?</h3>
              <p className="resume-cta-desc">
                Review my structured work history, categorized tech stack, and key project contributions in a modern interactive view, or export directly as a print-ready PDF.
              </p>
            </div>
            <div className="resume-cta-actions">
              <button 
                type="button" 
                className="resume-btn-view"
                onClick={() => window.dispatchEvent(new CustomEvent('open-resume-modal'))}
              >
                <IconComponent icon="mdi:eye-outline" />
                <span>View Resume</span>
              </button>
              <button 
                type="button" 
                className="resume-btn-download"
                onClick={() => {
                  window.dispatchEvent(new CustomEvent('open-resume-modal'));
                  setTimeout(() => window.print(), 350);
                }}
              >
                <IconComponent icon="mdi:download" />
                <span>Download PDF</span>
              </button>
            </div>
          </div>

          {/* Sticky Sidebar + Scroll-Driven Stacking Bento Deck */}
          <div className="experience-bento-layout">
            {/* Left Sticky Career Navigator */}
            <aside className="experience-sticky-sidebar">
              <div className="sidebar-panel">
                <div className="sidebar-top">
                  <span className="sidebar-kicker">Career Trajectory</span>
                  <span className="sidebar-step">
                    {formatNum(activeIndex)} / {formatNum(experiences.length - 1)}
                  </span>
                </div>

                <h3 className="sidebar-heading">
                  Building Scalable Web &amp; UI Systems
                </h3>
                <p className="sidebar-copy">
                  Scroll to stack through each chapter of my frontend &amp; UI/UX engineering journey.
                </p>

                <div className="sidebar-progress-bar">
                  <motion.div
                    className="sidebar-progress-fill"
                    style={{ scaleX: smoothProgress }}
                  />
                </div>

                <nav className="sidebar-chapters" aria-label="Experience chapters">
                  {experiences.map((exp, index) => {
                    const isActive = activeIndex === index;
                    return (
                      <button
                        key={index}
                        type="button"
                        className={`sidebar-chapter-btn ${isActive ? "active" : ""}`}
                        onClick={() => scrollToCard(index)}
                      >
                        {isActive && (
                          <motion.span
                            layoutId="bento-sidebar-pill"
                            className="chapter-pill-bg"
                            transition={{ type: "spring", stiffness: 360, damping: 30 }}
                          />
                        )}
                        <span className="chapter-icon-mini">
                          <IconComponent icon={exp.icon} />
                        </span>
                        <div className="chapter-text-mini">
                          <span className="chapter-name">{exp.company}</span>
                          <span className="chapter-date">{exp.period}</span>
                        </div>
                      </button>
                    );
                  })}
                </nav>

                <div className="sidebar-mini-stats">
                  <div className="mini-stat">
                    <strong>{experiences.length}</strong>
                    <span>Roles</span>
                  </div>
                  <div className="mini-stat">
                    <strong>7+</strong>
                    <span>Enterprise Modules</span>
                  </div>
                  <div className="mini-stat">
                    <strong>2021–26</strong>
                    <span>Timeline</span>
                  </div>
                </div>
              </div>
            </aside>

            {/* Right Scroll-Spotlight Bento Cards */}
            <div ref={stackRef} className="experience-stack-column">
              {experiences.map((exp, index) => (
                <ExperienceBentoCard
                  key={index}
                  exp={exp}
                  index={index}
                  isActive={activeIndex === index}
                  cardRef={(el) => {
                    cardRefs.current[index] = el;
                  }}
                  onSelect={() => scrollToCard(index)}
                  onOpenProjects={setSelectedExperienceModal}
                />
              ))}
            </div>
          </div>
        </div>

        {/* Experience Projects & Modules Modal */}
        <ExperienceProjectsModal 
          experience={selectedExperienceModal}
          isOpen={Boolean(selectedExperienceModal)}
          onClose={() => setSelectedExperienceModal(null)}
        />
      </section>
    );
  }
