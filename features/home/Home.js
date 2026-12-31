"use client";
import Image from "next/image";
import Button from "@/components/ui/Button/Button";
import "./Home.scss";
import IconComponent from "@/components/IconComponent";
import { useEffect, useRef, useState } from "react";
import About from "@/features/about/About";
import Services from "@/features/services/Services";
import Projects from "../projects/Projects";
import Experience from "../experience/Experience";
import { AppIcons } from "@/data/appIcons";
import {
  motion,
  useScroll,
  useSpring,
  useTransform,
  useMotionValue,
  useMotionTemplate,
  useInView,
  animate,
  MotionConfig,
} from "framer-motion";

const LUXURY_EASE = [0.22, 1, 0.36, 1];

const heroContainerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.08,
    },
  },
};

const heroItemVariants = {
  hidden: { opacity: 0, y: 28, filter: "blur(6px)" },
  visible: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: {
      duration: 0.75,
      ease: LUXURY_EASE,
    },
  },
};

const sectionRevealProps = {
  initial: { opacity: 0, y: 40 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.12 },
  transition: { duration: 0.75, ease: LUXURY_EASE },
};

function AnimatedCounter({ target, suffix = "" }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.5 });
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!isInView) return;
    const controls = animate(0, target, {
      duration: 1.8,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (latest) => setCount(Math.round(latest)),
    });
    return () => controls.stop();
  }, [isInView, target]);

  return (
    <span ref={ref}>
      {count}
      {suffix}
    </span>
  );
}

export default function Home() {
  const heroVisualRef = useRef(null);
  const skillsSectionRef = useRef(null);

  // Scroll-linked top laser beam
  const { scrollYProgress } = useScroll();
  const scrollBeamScale = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 32,
    restDelta: 0.001,
  });

  // 3D magnetic parallax for hero portrait
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const smoothX = useSpring(pointerX, { stiffness: 160, damping: 22 });
  const smoothY = useSpring(pointerY, { stiffness: 160, damping: 22 });
  const rotateY = useTransform(smoothX, [-0.5, 0.5], [-12, 12]);
  const rotateX = useTransform(smoothY, [-0.5, 0.5], [12, -12]);
  const floatGlowX = useTransform(smoothX, [-0.5, 0.5], [-18, 18]);
  const floatGlowY = useTransform(smoothY, [-0.5, 0.5], [-18, 18]);

  // Cursor-tracking spotlight for skills section
  const skillMouseX = useMotionValue(-500);
  const skillMouseY = useMotionValue(-500);
  const skillsSpotlight = useMotionTemplate`radial-gradient(460px circle at ${skillMouseX}px ${skillMouseY}px, rgba(99, 102, 241, 0.18), rgba(56, 189, 248, 0.06) 45%, transparent 72%)`;

  const handleHeroPointerMove = (e) => {
    if (!heroVisualRef.current) return;
    const rect = heroVisualRef.current.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    pointerX.set(nx);
    pointerY.set(ny);
  };

  const handleHeroPointerLeave = () => {
    pointerX.set(0);
    pointerY.set(0);
  };

  const handleSkillsPointerMove = (e) => {
    if (!skillsSectionRef.current) return;
    const rect = skillsSectionRef.current.getBoundingClientRect();
    skillMouseX.set(e.clientX - rect.left);
    skillMouseY.set(e.clientY - rect.top);
  };

  const handleSkillsPointerLeave = () => {
    skillMouseX.set(-500);
    skillMouseY.set(-500);
  };

  /* ===============================
     DATA ARRAYS
  =============================== */
  const roles = [
    "Frontend UI Developer",
    "UI/UX Developer",
    "React.js Developer",
    "Web UI Developer"
  ];
  const roleColors = ["#9238faff", "#fa7901ff", "#14b8a6", "#3b82f6"];


  const statsData = [
    {
      renderIcon: () => (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          <rect x="2" y="7" width="20" height="14" rx="2" ry="2" />
          <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
        </svg>
      ),
      target: 10,
      suffix: "+",
      label: "Projects Completed",
      variant: "purple",
      barColor: "#6366f1",
    },
    {
      renderIcon: () => (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="8" r="6" />
          <path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11" />
        </svg>
      ),
      target: 1,
      suffix: "+",
      label: "Years Experience",
      variant: "blue",
      barColor: "#2563eb",
    },
    {
      renderIcon: () => (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          <polyline points="16 18 22 12 16 6" />
          <polyline points="8 6 2 12 8 18" />
        </svg>
      ),
      target: 12,
      suffix: "+",
      label: "Technologies & Tools",
      variant: "emerald",
      barColor: "#059669",
    },
    {
      renderIcon: () => (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
          <polyline points="14 2 14 8 20 8" />
          <line x1="16" y1="13" x2="8" y2="13" />
          <line x1="16" y1="17" x2="8" y2="17" />
        </svg>
      ),
      target: 20,
      suffix: "k+",
      label: "Lines of Code Written",
      variant: "orange",
      barColor: "#ea580c",
    },
  ];

  const skillsData = [
    {
      name: "HTML5",
      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg",
      progress: "95%",
    },
    {
      name: "CSS3",
      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg",
      progress: "90%",
    },
    {
      name: "Sass",
      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/sass/sass-original.svg",
      progress: "80%",
    },
    {
      name: "jQuery",
      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/jquery/jquery-original.svg",
      progress: "82%",
    },
    {
      name: "Bootstrap",
      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/bootstrap/bootstrap-original.svg",
      progress: "88%",
    },
    {
      name: "Tailwind CSS",
      icon: "logos:tailwindcss-icon",  
      progress: "90%",
      isIconify: true,
    },
    {
      name: "JavaScript",
      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg",
      progress: "85%",
    },
    {
      name: "Next.js",
      icon: "logos:nextjs-icon",   
      progress: "90%",
      isIconify: true,
    },
    {
      name: "React",
      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg",
      progress: "75%",
    },

    {
      name: "Git",
      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg",
      progress: "78%",
    },
    {
      name: "Figma",
      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/figma/figma-original.svg",
      progress: "85%",
    },

    {
      name: "Canva Design",
      icon: "devicon:canva",   
      progress: "85%",
      isIconify: true,
    },
  ];

  const projectsData = [
    {
      title: "Unnati Enterprise",
      description:
        "Certified safety equipment & industrial PPE supplier website built with Next.js and SCSS.",
      image: "/assets/img/Unnati-Enterprise.png",
      tags: ["Next.js", "React", "SCSS"],
    },
    {
      title: "Modern E-Commerce Website",
      description:
        "Responsive online store built with Next.js and modern UI principles.",
      image: "/assets/img/blue-berry-p1.png",
      tags: ["Next.js", "React", "SCSS"],
    },
    {
      title: "Gaming Portfolio Website",
      description:
        "Personal brand website with animated hero and dark theme design.",
      image: "/assets/img/omega-rwd.png",
      tags: ["React", "Framer Motion", "Sass"],
    },
    {
      title: "Admin Dashboard UI",
      description:
        "Clean and modern dashboard with authentication and analytics charts.",
      image: "/assets/img/hupp-tech.png",
      tags: ["Next.js", "Chart.js", "Bootstrap"],
    },
  ];

  const servicesData = [
    {
      icon: "mdi:web",
      title: "Web Development",
      description:
        "Building responsive and scalable web applications.",
    },
    {
      icon: "mdi:palette",
      title: "UI/UX Design",
      description:
        "Designing modern and user-focused interfaces.",
    },
    {
      icon: "mdi:speedometer",
      title: "Performance Optimization",
      description:
        "Improving website speed and user experience.",
    },
    {
      icon: "mdi:youtube",
      title: "Gaming Content Creation",
      description:
        "Creating engaging gaming content and streams.",
    },
  ];

  const [displayText, setDisplayText] = useState("");
  const [roleIndex, setRoleIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentRole = roles[roleIndex];
    let typingSpeed = isDeleting ? 50 : 100;

    const timeout = setTimeout(() => {
      if (!isDeleting) {
        setDisplayText(currentRole.substring(0, charIndex + 1));
        setCharIndex(charIndex + 1);

        if (charIndex + 1 === currentRole.length) {
          setTimeout(() => setIsDeleting(true), 1500);
        }
      } else {
        setDisplayText(currentRole.substring(0, charIndex - 1));
        setCharIndex(charIndex - 1);

        if (charIndex === 0) {
          setIsDeleting(false);
          setRoleIndex((prev) => (prev + 1) % roles.length);
        }
      }
    }, typingSpeed);

    return () => clearTimeout(timeout);
  }, [charIndex, isDeleting, roleIndex]);

  return (
    <MotionConfig reducedMotion="user">
      <div className="home">
        {/* Futuristic Scroll Laser Progress Beam */}
        <motion.div
          className="scroll-progress-beam"
          style={{ scaleX: scrollBeamScale }}
          aria-hidden="true"
        />

        {/* ================= HERO SECTION ================= */}
        <section
          className="hero"
          onMouseMove={handleHeroPointerMove}
          onMouseLeave={handleHeroPointerLeave}
        >
          {/* Futuristic Ambient Aurora Mesh */}
          <div className="hero-aurora" aria-hidden="true">
            <motion.div
              className="aurora-orb orb-1"
              animate={{
                x: [0, 35, -20, 0],
                y: [0, -25, 20, 0],
                scale: [1, 1.12, 0.96, 1],
              }}
              transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
            />
            <motion.div
              className="aurora-orb orb-2"
              animate={{
                x: [0, -30, 25, 0],
                y: [0, 30, -18, 0],
                scale: [1, 0.92, 1.08, 1],
              }}
              transition={{ duration: 16, repeat: Infinity, ease: "easeInOut" }}
            />
            <div className="hero-grid-overlay" />
          </div>

          <div className="hero-container">
            <div className="hero-content">
              <motion.div
                className="hero-text"
                variants={heroContainerVariants}
                initial="hidden"
                animate="visible"
              >
                <motion.div className="hero-greeting" variants={heroItemVariants}>
                  <span className="wave">👋</span>
                  <span>Hello, I&apos;m</span>
                  <span className="status-pill">
                    <span className="status-dot" />
                    Available for Projects
                  </span>
                </motion.div>

                <motion.h1 className="hero-title" variants={heroItemVariants}>
                  <span className="title-name">Tejas Machhi</span>
                  <span
                    className="title-role"
                    style={{ color: roleColors[roleIndex] }}
                  >
                    {displayText}
                    <span className="cursor">|</span>
                  </span>
                </motion.h1>

                <motion.p className="hero-description" variants={heroItemVariants}>
                  Frontend UI Developer &amp; UI/UX Specialist crafting modern, responsive, and user-centered web applications. Practical experience turning Figma designs into scalable React.js, Next.js, and PrimeReact interfaces with clean, modular SCSS.
                </motion.p>

                <motion.div className="hero-buttons" variants={heroItemVariants}>
                  <motion.div
                    whileHover={{ y: -3, scale: 1.03 }}
                    whileTap={{ scale: 0.97 }}
                    transition={{ type: "spring", stiffness: 400, damping: 22 }}
                  >
                    <Button
                      href="/projects"
                      variant="primary"
                      icon="mdi:arrow-right"
                    >
                      View My Work
                    </Button>
                  </motion.div>

                  <motion.div
                    whileHover={{ y: -3, scale: 1.03 }}
                    whileTap={{ scale: 0.97 }}
                    transition={{ type: "spring", stiffness: 400, damping: 22 }}
                  >
                    <Button
                      onClick={() => window.dispatchEvent(new CustomEvent('open-resume-modal'))}
                      variant="outline"
                      icon="mdi:file-document-outline"
                    >
                      View Resume
                    </Button>
                  </motion.div>

                  <motion.div
                    whileHover={{ y: -3, scale: 1.03 }}
                    whileTap={{ scale: 0.97 }}
                    transition={{ type: "spring", stiffness: 400, damping: 22 }}
                  >
                    <Button
                      href="/contact"
                      variant="secondary"
                      icon="mdi:email"
                    >
                      Get In Touch
                    </Button>
                  </motion.div>
                </motion.div>
              </motion.div>

              <motion.div
                className="code-icon"
                aria-hidden="true"
                animate={{
                  y: [-10, 10, -10],
                  rotate: [-4, 6, -4],
                }}
                transition={{
                  duration: 6,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              >
                <IconComponent icon="noto:rocket" />
              </motion.div>

              <motion.div
                ref={heroVisualRef}
                className="hero-image"
                initial={{ opacity: 0, scale: 0.88, y: 24 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ duration: 0.9, delay: 0.2, ease: LUXURY_EASE }}
              >
                <motion.div
                  className="hero-img-container"
                  style={{
                    rotateX,
                    rotateY,
                    transformPerspective: 1000,
                  }}
                >
                  <motion.div
                    className="hero-holo-glow"
                    aria-hidden="true"
                    style={{ x: floatGlowX, y: floatGlowY }}
                  />

                  <div className="hero-img-frame">
                    <Image
                      src={AppIcons.HeroBanner}
                      alt="Tejas Machhi"
                      width={400}
                      height={400}
                      className="hero-img"
                      priority
                    />
                  </div>

                  {/* Floating HUD Chips */}
                  <motion.div
                    className="hero-hud-chip chip-top"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0, y: [0, -8, 0] }}
                    transition={{
                      opacity: { delay: 0.7, duration: 0.5 },
                      x: { delay: 0.7, duration: 0.5 },
                      y: { delay: 0.7, duration: 4, repeat: Infinity, ease: "easeInOut" },
                    }}
                  >
                    <IconComponent icon="logos:react" />
                    <span>React &amp; Next.js</span>
                  </motion.div>

                  <motion.div
                    className="hero-hud-chip chip-bottom"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0, y: [0, 8, 0] }}
                    transition={{
                      opacity: { delay: 0.85, duration: 0.5 },
                      x: { delay: 0.85, duration: 0.5 },
                      y: { delay: 0.85, duration: 4.5, repeat: Infinity, ease: "easeInOut" },
                    }}
                  >
                    <IconComponent icon="mdi:sparkles" />
                    <span>UI/UX Craft</span>
                  </motion.div>
                </motion.div>
              </motion.div>
            </div>

            {/* ================= STATS ================= */}
            <motion.div
              className="hero-stats"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.25 }}
              variants={{
                hidden: {},
                visible: {
                  transition: { staggerChildren: 0.1 },
                },
              }}
            >
              {statsData.map((stat, index) => (
                <motion.div
                  className={`stat-item stat-${stat.variant}`}
                  key={index}
                  variants={{
                    hidden: { opacity: 0, y: 26, scale: 0.96 },
                    visible: {
                      opacity: 1,
                      y: 0,
                      scale: 1,
                      transition: { duration: 0.6, ease: LUXURY_EASE },
                    },
                  }}
                  whileHover={{
                    y: -6,
                    scale: 1.02,
                    transition: { type: "spring", stiffness: 360, damping: 24 },
                  }}
                >
                  <div className="stat-icon">
                    {stat.renderIcon ? stat.renderIcon() : <IconComponent icon={stat.icon} />}
                  </div>
                  <div className="stat-info">
                    <div className="stat-number">
                      <AnimatedCounter target={stat.target} suffix={stat.suffix} />
                    </div>
                    <div className="stat-label">{stat.label}</div>
                    <motion.div
                      className="stat-bar"
                      style={{ backgroundColor: stat.barColor }}
                      initial={{ scaleX: 0 }}
                      whileInView={{ scaleX: 1 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.9, delay: 0.2 + index * 0.08, ease: LUXURY_EASE }}
                    />
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>

        <motion.section className="about-section" {...sectionRevealProps}>
          <About />
        </motion.section>

        {/* ================= Experience section ================= */}
        <motion.section className="experience-section" {...sectionRevealProps}>
          <Experience />
        </motion.section>

        {/* ================= SKILLS SECTION ================= */}
        <section
          ref={skillsSectionRef}
          className="skills"
          onMouseMove={handleSkillsPointerMove}
          onMouseLeave={handleSkillsPointerLeave}
        >
          <motion.div
            className="skills-spotlight"
            style={{ background: skillsSpotlight }}
            aria-hidden="true"
          />

          <div className="container">
            <motion.div className="section-header" {...sectionRevealProps}>
              <span className="skills-kicker">Interactive Tech Matrix</span>
              <h2 className="section-title">Technologies &amp; Tools I Use</h2>
              <p className="section-subtitle">
                The technologies and tools I use to build clean, responsive, and high-performing web applications.
                Committed to efficiency, scalability, and writing maintainable, well-structured code.
              </p>
            </motion.div>

            <motion.div
              className="skills-grid"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.12 }}
              variants={{
                hidden: {},
                visible: { transition: { staggerChildren: 0.055 } },
              }}
            >

              {skillsData.map((skill, index) => (
                <motion.div
                  className="skill-card"
                  key={index}
                  variants={{
                    hidden: { opacity: 0, y: 28, scale: 0.92 },
                    visible: {
                      opacity: 1,
                      y: 0,
                      scale: 1,
                      transition: { duration: 0.55, ease: LUXURY_EASE },
                    },
                  }}
                  whileHover={{
                    y: -8,
                    scale: 1.03,
                    transition: { type: "spring", stiffness: 380, damping: 22 },
                  }}
                >
                  <div className="skill-card-glow" aria-hidden="true" />
                  <div className="skill-icon">
                    {skill.isIconify ? (
                      <IconComponent icon={skill.icon} />
                    ) : (
                      <img src={skill.icon} alt={skill.name} />
                    )}
                  </div>

                  <h3>{skill.name}</h3>

                  <div className="skill-meter">
                    <div className="skill-meter-track">
                      <motion.div
                        className="skill-meter-fill"
                        initial={{ scaleX: 0 }}
                        whileInView={{ scaleX: 1 }}
                        viewport={{ once: true }}
                        transition={{
                          duration: 0.9,
                          delay: 0.15 + index * 0.03,
                          ease: LUXURY_EASE,
                        }}
                        style={{ width: skill.progress }}
                      />
                    </div>
                    <span className="skill-percent">{skill.progress}</span>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>

        <motion.div {...sectionRevealProps}>
          <Projects />
        </motion.div>

        {/* ================= Service section ================= */}
        <motion.section className="services-section" {...sectionRevealProps}>
          <Services />
        </motion.section>

        {/* ================= CTA ================= */}
        <section className="contact-cta">
          <div className="container">
            <motion.div
              className="cta-content"
              initial={{ opacity: 0, y: 36, scale: 0.97 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.75, ease: LUXURY_EASE }}
            >
              <h2>Let&apos;s Work Together</h2>
              <p>
                Have a project in mind? Let&apos;s create
                something amazing together.
              </p>

              <motion.div
                className="cta-btn-wrap"
                whileHover={{ y: -3, scale: 1.04 }}
                whileTap={{ scale: 0.97 }}
                transition={{ type: "spring", stiffness: 400, damping: 22 }}
              >
                <Button
                  href="/contact"
                  variant="primary"
                  icon="mdi:send"
                >
                  Get In Touch
                </Button>
              </motion.div>
            </motion.div>
          </div>
        </section>
      </div>
    </MotionConfig>
  );
}