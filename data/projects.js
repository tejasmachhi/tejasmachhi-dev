export const projects = [
  {
    id: 0,
    title: "Template Lab — HTML & Doc Viewer",
    slug: "template-lab",
    description: "Live HTML email template testing studio and document/PDF viewer with split code editor, Doc/PDF, Email (650px), and Mobile preview modes, zoom controls, and PDF export.",
    tech: ["Next.js", "React", "HTML/CSS", "Email Templates", "Doc / PDF"],
    image: "/assets/img/template-lab.png",
    liveLink: "https://html-template-viewer-eosin.vercel.app/",
    overview: "Template Lab is a live browser-based studio built for testing HTML email templates, transactional layouts, and printable HTML documents. It pairs a line-numbered HTML source editor with a real-time preview canvas so developers and designers can verify email rendering, document formatting, and responsive breakpoints in one workspace.",
    features: [
      "Split-pane live HTML source editor with line numbers, character/line counter, Format HTML, Copy HTML, Reset, and Clear controls",
      "Three dedicated preview modes: Doc / PDF layout, Email Client (650px fixed-width centered inbox standard), and Mobile viewport",
      "Interactive preview zoom controls (zoom in/out, percentage display, and reset) with a dotted studio canvas",
      "Built-in Send Email test workflow, one-click Print, and Save PDF export actions",
      "Dark and light studio mode toggle for testing templates across themes"
    ],
    developmentProcess: "Designed to solve the real workflow pain of testing custom HTML email templates and document/email layouts during frontend delivery. Built with a clean split studio layout, isolated preview rendering, responsive viewport toggles, and print-ready PDF output."
  },
  {
    id: 1,
    title: "Unnati Enterprise",
    slug: "unnati-enterprise",
    description: "Industrial safety equipment & PPE supplier platform built with Next.js & SCSS, featuring responsive catalogs and quotation inquiry workflows.",
    tech: ["Next.js", "React", "SCSS", "JavaScript", "Responsive Design"],
    image: "/assets/img/Unnati-Enterprise.png",
    liveLink: "https://unnati-enterprise-website.vercel.app",
    githubLink: "https://github.com/tejasmachhi/unnati-enterprise-website",
    overview: "Unnati Enterprise is Gujarat's trusted partner for high-performance industrial safety equipment and certified PPE supplies. The web platform provides comprehensive catalogs for ISI & CE certified personal protective equipment, fire safety systems, and road safety solutions designed for factories, construction sites, and warehouses with intuitive quote request and consultation flows.",
    features: [
      "Interactive product showcase for ISI & CE certified safety equipment and PPE",
      "Direct expert quotation request and consultation inquiry workflows",
      "Modern, mobile-responsive user interface built with Next.js and SCSS",
      "Fast page load speeds and optimized visual assets",
      "Cross-device and cross-browser responsive layout"
    ],
    developmentProcess: "Designed and developed using Next.js with modular SCSS styling. Focused on clean industrial branding, clear call-to-actions, accessible product categorization, and seamless mobile responsiveness for B2B industrial clients."
  },
  {
    id: 2,
    title: "Omega",
    slug: "omega",
    description: "Responsive Web Design with modern UI/UX principles and clean aesthetics",
    tech: ["HTML", "CSS", "JavaScript", "Responsive Design"],
    image: "/assets/img/omega-rwd.png",
    liveLink: "https://omega-project.example.com",
    githubLink: "https://github.com/tejasmachhi/omega"
  },
  {
    id: 3,
    title: "Lorem 5-Page",
    slug: "lorem-5-page",
    description: "Multi-page responsive website built with Bootstrap framework and jQuery",
    tech: ["HTML", "Bootstrap", "jQuery", "Responsive Design"],
    image: "/assets/img/lorem-5-page.png",
    liveLink: "https://lorem-project.example.com",
    githubLink: "https://github.com/tejasmachhi/lorem-5-page"
  },
  {
    id: 4,
    title: "Rocket Media",
    slug: "rocket-media",
    description: "Modern business website with interactive animations and dynamic content",
    tech: ["HTML", "CSS", "JavaScript", "Animations"],
    image: "/assets/img/rocket-media.png",
    liveLink: "https://rocket-media-demo.vercel.app/",
    githubLink: "https://github.com/tejasmachhi/rocket-media"
  },
  {
    id: 5,
    title: "Hupp Tech",
    slug: "hupp-tech",
    description: "Technology company landing page with modern design and user experience",
    tech: ["HTML", "CSS", "jQuery", "UI/UX Design"],
    image: "/assets/img/hupp-tech.png",
    liveLink: "https://hupp-tech.example.com",
    githubLink: "https://github.com/tejasmachhi/hupp-tech"
  },
  {
    id: 6,
    title: "Blue Berry",
    slug: "blue-berry",
    description: "E-commerce website with responsive design and modern shopping experience",
    tech: ["HTML", "CSS", "Bootstrap", "E-commerce"],
    image: "/assets/img/blue-berry-p1.png",
    liveLink: "https://blue-berry-azure.vercel.app/",
    githubLink: "https://github.com/tejasmachhi/blue-berry"
  },
  {
    id: 7,
    title: "AI Tool Directory",
    slug: "ai-tool-directory",
    description: "AI-generated web page showcasing various AI tools and technologies",
    tech: ["HTML", "CSS", "JavaScript", "AI Integration"],
    image: "/assets/img/Ai-tools.png",
    liveLink: "https://ai-tools.example.com",
    githubLink: "https://github.com/tejasmachhi/ai-tools"
  }
];

export const getProjectBySlug = (slug) => {
  return projects.find(project => project.slug === slug);
};

export const getAllProjectSlugs = () => {
  return projects.map(project => project.slug);
};
