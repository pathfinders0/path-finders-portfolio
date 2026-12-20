import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Menu, X, ArrowRight, Code, Shield, Cpu, Sparkles, Terminal,
  ExternalLink, Github, Instagram, MessageCircle, Phone,
  Mail, Send, CheckCircle2, ChevronRight, Award, Briefcase
} from 'lucide-react';

// ==========================================
// CONTACT DETAILS & LINKS (single source of truth)
// ==========================================

const CONTACT_EMAIL = 'path.finders0.100@gmail.com';
const CONTACT_PHONE = '+916367336285';
const WHATSAPP_URL = 'https://wa.me/916367336285';
const INSTAGRAM_BRAND_URL = 'https://www.instagram.com/path_finders0.10';
const INSTAGRAM_PERSONAL_URL = 'https://www.instagram.com/virendrasingh_rajpurohit_/';
const CREATOR_NAME = 'Virendra Singh';

// ==========================================
// REUSABLE COMPONENTS
// ==========================================

const Button = ({ children, variant = 'primary', className = '', onClick, type = 'button', href, target, rel }) => {
  const baseStyle = "px-6 py-3 rounded-xl font-medium transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer shadow-lg text-sm sm:text-base";
  const variants = {
    primary: "bg-gradient-to-r from-cyan-500 to-blue-600 text-white hover:from-cyan-400 hover:to-blue-500 hover:shadow-cyan-500/25",
    secondary: "bg-slate-800/80 text-slate-200 border border-slate-700/80 hover:bg-slate-700/80 hover:border-slate-600 hover:text-white",
    outline: "border border-cyan-500/50 text-cyan-400 hover:bg-cyan-500/10",
    whatsapp: "bg-gradient-to-r from-green-500 to-emerald-600 text-white hover:from-green-400 hover:to-emerald-500 hover:shadow-green-500/25"
  };

  if (href) {
    return (
      <a href={href} target={target} rel={rel} className={`${baseStyle} ${variants[variant]} ${className}`}>
        {children}
      </a>
    );
  }

  return (
    <button type={type} onClick={onClick} className={`${baseStyle} ${variants[variant]} ${className}`}>
      {children}
    </button>
  );
};

const SectionHeader = ({ subtitle, title, description, center = true }) => (
  <div className={`mb-16 ${center ? 'text-center' : 'text-left'} max-w-3xl ${center ? 'mx-auto' : ''}`}>
    {subtitle && (
      <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-xs font-semibold uppercase tracking-wider mb-4">
        <Sparkles size={14} />
        {subtitle}
      </div>
    )}
    <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight mb-4">
      {title}
    </h2>
    {description && (
      <p className="text-slate-400 text-base sm:text-lg leading-relaxed">
        {description}
      </p>
    )}
  </div>
);

// ==========================================
// NAVIGATION BAR COMPONENT
// ==========================================

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Skills', href: '#skills' },
    { name: 'Experience', href: '#experience' },
    { name: 'Projects', href: '#projects' },
    { name: 'Certifications', href: '#certifications' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'bg-slate-950/85 backdrop-blur-md border-b border-slate-800/80 py-4 shadow-xl' : 'bg-transparent py-6'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        <a href="#home" className="flex items-center gap-3 group">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center text-white font-black text-lg shadow-lg shadow-cyan-500/20 group-hover:scale-105 transition-transform">
            PF
          </div>
          <span className="font-black text-xl tracking-wider text-white">
            PATH <span className="text-cyan-400">FINDER</span>
          </span>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-1 bg-slate-900/60 border border-slate-800/80 px-4 py-2 rounded-full backdrop-blur-sm">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="px-4 py-2 rounded-full text-slate-300 hover:text-cyan-400 hover:bg-slate-800/50 text-sm font-medium transition-all"
            >
              {link.name}
            </a>
          ))}
        </nav>

        <div className="hidden lg:block">
          <Button href="#contact" variant="primary" className="py-2.5 px-5 text-sm">
            Let's Connect
          </Button>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="lg:hidden text-slate-300 hover:text-white p-2 rounded-lg bg-slate-900 border border-slate-800"
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle Menu"
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu Dropdown */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-slate-950/95 border-b border-slate-800 backdrop-blur-xl shadow-2xl"
          >
            <div className="px-4 pt-4 pb-6 space-y-2">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className="block px-4 py-3 rounded-xl text-slate-300 hover:bg-cyan-500/10 hover:text-cyan-400 font-medium transition-all"
                >
                  {link.name}
                </a>
              ))}
              <div className="pt-2">
                <Button href="#contact" onClick={() => setIsOpen(false)} variant="primary" className="w-full justify-center">
                  Let's Connect
                </Button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

// ==========================================
// SECTION 1: HOME
// ==========================================

const Hero = () => {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center pt-32 pb-20 overflow-hidden bg-slate-950">
      {/* Background glow effects */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-cyan-500/15 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-[400px] h-[400px] bg-blue-600/10 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7 text-center lg:text-left"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 font-medium text-sm mb-6">
              <Terminal size={16} />
              Welcome to PATH FINDER Digital Space
            </div>

            <h1 className="text-4xl sm:text-6xl lg:text-7xl font-black text-white tracking-tight leading-[1.1] mb-6">
              Exploring Technology. <br />
              <span className="bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-500 bg-clip-text text-transparent">
                Building Digital Possibilities.
              </span>
            </h1>

            <p className="text-slate-400 text-lg sm:text-xl max-w-2xl mx-auto lg:mx-0 mb-8 leading-relaxed">
              A personal digital brand dedicated to cybersecurity, modern web development, continuous learning, and digital innovation.
            </p>
            <p className="text-xs text-slate-500 font-medium uppercase tracking-wider text-center lg:text-left mb-8">
              Created by Virendra Singh
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 mb-8">
              <Button href="#projects" variant="primary" className="w-full sm:w-auto">
                Explore My Work <ArrowRight size={18} />
              </Button>
              <Button href="#contact" variant="secondary" className="w-full sm:w-auto">
                Let's Connect
              </Button>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:col-span-5"
          >
            <div className="relative mx-auto max-w-md lg:max-w-none">
              <div className="absolute inset-0 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-3xl blur-2xl opacity-20 -z-10" />
              <div className="bg-slate-900/90 border border-slate-800/80 rounded-3xl p-6 sm:p-8 backdrop-blur-xl shadow-2xl">
                <div className="flex items-center justify-between pb-6 border-b border-slate-800 mb-6">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-red-500/80" />
                    <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
                    <div className="w-3 h-3 rounded-full bg-green-500/80" />
                  </div>
                  <span className="text-xs font-mono text-slate-400">pathfinder_core.sys</span>
                </div>

                <div className="space-y-4 font-mono text-sm">
                  <div className="p-4 rounded-2xl bg-slate-950/60 border border-slate-800/80 flex items-center gap-4">
                    <div className="w-10 h-10 rounded-xl bg-cyan-500/10 text-cyan-400 flex items-center justify-center shrink-0">
                      <Shield size={20} />
                    </div>
                    <div>
                      <p className="text-white font-bold">Cybersecurity & Safety</p>
                      <p className="text-slate-400 text-xs">Security fundamentals & awareness</p>
                    </div>
                  </div>

                  <div className="p-4 rounded-2xl bg-slate-950/60 border border-slate-800/80 flex items-center gap-4">
                    <div className="w-10 h-10 rounded-xl bg-blue-500/10 text-blue-400 flex items-center justify-center shrink-0">
                      <Code size={20} />
                    </div>
                    <div>
                      <p className="text-white font-bold">Web Development</p>
                      <p className="text-slate-400 text-xs">React, JavaScript, modern interfaces</p>
                    </div>
                  </div>

                  <div className="p-4 rounded-2xl bg-slate-950/60 border border-slate-800/80 flex items-center gap-4">
                    <div className="w-10 h-10 rounded-xl bg-purple-500/10 text-purple-400 flex items-center justify-center shrink-0">
                      <Cpu size={20} />
                    </div>
                    <div>
                      <p className="text-white font-bold">Innovation & Learning</p>
                      <p className="text-slate-400 text-xs">Continuous technology exploration</p>
                    </div>
                  </div>
                </div>

                <div className="mt-6 pt-4 border-t border-slate-800 text-center">
                  <span className="text-xs text-slate-400 font-mono">STATUS: ACTIVE & EVOLVING</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

// ==========================================
// SECTION 2: ABOUT ME
// ==========================================

const About = () => {
  return (
    <section id="about" className="py-24 bg-slate-900/50 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          subtitle="About Me"
          title="The Mind Behind PATH FINDER"
          description="Driven by curiosity, focused on security, and dedicated to building modern digital solutions."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6">
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-3xl blur-2xl opacity-15" />
              <div className="bg-slate-900 border border-slate-800 rounded-3xl p-8 shadow-2xl relative z-10">
                <h3 className="text-2xl font-bold text-white mb-4">Hello, I'm PATH FINDER</h3>
                <p className="text-slate-300 leading-relaxed mb-6">
                  I am a passionate technology enthusiast and digital creator dedicated to exploring the intersection of cybersecurity, modern web development, and digital innovation. My journey is defined by a constant drive to learn, build, and secure digital spaces.
                </p>
                <p className="text-slate-400 leading-relaxed mb-6">
                  Whether I'm diving into cybersecurity fundamentals, developing responsive React applications, or exploring emerging AI and digital tools, my focus remains on quality, precision, and continuous improvement.
                </p>
                <div className="grid grid-cols-2 gap-4 pt-4 border-t border-slate-800">
                  <div>
                    <p className="text-white font-bold text-lg">Focus Areas</p>
                    <p className="text-slate-400 text-sm mt-1">Security & Development</p>
                  </div>
                  <div>
                    <p className="text-white font-bold text-lg">Mindset</p>
                    <p className="text-slate-400 text-sm mt-1">Continuous Growth</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-6">
            {[
              {
                icon: <Shield className="w-6 h-6 text-cyan-400" />,
                title: "Cybersecurity",
                description: "Understanding core security principles, cybercrime awareness, and digital protection."
              },
              {
                icon: <Code className="w-6 h-6 text-blue-400" />,
                title: "Web Development",
                description: "Building responsive, user-friendly websites and applications using modern web technologies."
              },
              {
                icon: <Sparkles className="w-6 h-6 text-purple-400" />,
                title: "Digital Creativity",
                description: "Crafting engaging content, creative designs, and meaningful digital experiences."
              },
              {
                icon: <Cpu className="w-6 h-6 text-emerald-400" />,
                title: "Learning & Innovation",
                description: "Constantly exploring new tools, AI advancements, and technology trends."
              }
            ].map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                className="bg-slate-900/80 border border-slate-800 rounded-2xl p-6 hover:border-cyan-500/50 transition-all duration-300 group"
              >
                <div className="w-12 h-12 rounded-xl bg-slate-950 border border-slate-800 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  {item.icon}
                </div>
                <h4 className="text-lg font-bold text-white mb-2">{item.title}</h4>
                <p className="text-slate-400 text-sm leading-relaxed">{item.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

// ==========================================
// SECTION 3: SKILLS
// ==========================================

const skillsData = [
  {
    category: "Cybersecurity",
    icon: <Shield className="w-5 h-5 text-cyan-400" />,
    skills: ["Cybersecurity Fundamentals", "Cybercrime Awareness", "Digital Security"]
  },
  {
    category: "Web Development",
    icon: <Code className="w-5 h-5 text-blue-400" />,
    skills: ["HTML", "CSS", "JavaScript", "React", "Responsive Web Design"]
  },
  {
    category: "Technology",
    icon: <Cpu className="w-5 h-5 text-purple-400" />,
    skills: ["AI Tools", "Digital Tools", "Technology Exploration"]
  },
  {
    category: "Digital Creativity",
    icon: <Sparkles className="w-5 h-5 text-emerald-400" />,
    skills: ["Content Creation", "Social Media Content", "Creative Design"]
  }
];

const Skills = () => {
  return (
    <section id="skills" className="py-24 bg-slate-950 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          subtitle="Expertise"
          title="Skills & Capabilities"
          description="Core domains and technical competencies developed through continuous practice and exploration."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {skillsData.map((group, index) => (
            <motion.div
              key={group.category}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              className="bg-slate-900/80 border border-slate-800 rounded-3xl p-8 hover:border-cyan-500/40 transition-all duration-300 shadow-xl"
            >
              <div className="flex items-center gap-3 mb-6 pb-4 border-b border-slate-800">
                <div className="w-10 h-10 rounded-xl bg-slate-950 border border-slate-800 flex items-center justify-center">
                  {group.icon}
                </div>
                <h3 className="text-xl font-bold text-white">{group.category}</h3>
              </div>

              <div className="flex flex-wrap gap-3">
                {group.skills.map((skill) => (
                  <span
                    key={skill}
                    className="px-4 py-2.5 rounded-xl bg-slate-950/80 border border-slate-800/80 text-slate-300 text-sm font-medium hover:border-cyan-500/50 hover:text-cyan-400 transition-all"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

// ==========================================
// SECTION 4: EXPERIENCE
// ==========================================

const Experience = () => {
  return (
    <section id="experience" className="py-24 bg-slate-900/50 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          subtitle="Experience"
          title="Professional Exposure"
          description="Practical exposure and learning acquired through real-world operational environments."
        />

        <div className="max-w-3xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="bg-slate-900 border border-slate-800 rounded-3xl p-8 sm:p-10 shadow-2xl relative overflow-hidden group hover:border-cyan-500/50 transition-all duration-300"
          >
            {/* Decorative accent */}
            <div className="absolute top-0 right-0 w-32 h-32 bg-cyan-500/10 rounded-bl-full pointer-events-none group-hover:bg-cyan-500/20 transition-all" />

            <div className="flex items-center gap-4 mb-6">
              <div className="w-14 h-14 rounded-2xl bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 flex items-center justify-center">
                <Briefcase size={28} />
              </div>
              <div>
                <span className="text-cyan-400 font-semibold text-xs uppercase tracking-wider block mb-1">Internship Experience</span>
                <h3 className="text-2xl font-black text-white">Cyber Crime Department</h3>
                <p className="text-slate-400 text-sm mt-0.5">Rajasthan Police Headquarters, Jaipur</p>
              </div>
            </div>

            <p className="text-slate-300 text-base leading-relaxed mb-6">
              Gained valuable exposure and practical understanding of digital security protocols and administrative workflows within official cyber safety frameworks.
            </p>

            <div className="space-y-3 pt-6 border-t border-slate-800">
              {[
                "Cybersecurity operations and institutional awareness",
                "Cybercrime reporting procedures and protocols",
                "Digital evidence handling fundamentals",
                "Financial cyber fraud awareness and prevention",
                "Victim guidance and security advisory support"
              ].map((item, index) => (
                <div key={index} className="flex items-start gap-3">
                  <div className="w-5 h-5 rounded-full bg-cyan-500/10 text-cyan-400 flex items-center justify-center shrink-0 mt-0.5">
                    <CheckCircle2 size={14} />
                  </div>
                  <span className="text-slate-300 text-sm">{item}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

// ==========================================
// SECTION 5: PROJECTS
// ==========================================

const projectsData = [
  {
    id: 1,
    title: "ELVY HARDWARE",
    description: "Designed and developed a professional website for ELVY HARDWARE, a premium architectural hardware brand based in Bengaluru. The website showcases product categories, an interactive product catalogue, premium finishes, brand information, and customer inquiry options.",
    image: "https://images.unsplash.eno/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=800&q=80",
    tags: ["Business Website", "Web Development", "Responsive UI"],
    liveUrl: "https://elvyhardware.vercel.app/",
    target: "_blank",
    rel: "noopener noreferrer",
    buttonText: "View Live Website",
    highlights: [
      "Professional business website design",
      "Product categories and interactive catalogue",
      "Responsive website layout",
      "Product finishes and collection showcase",
      "Customer inquiry and contact options"
    ]
  },
  {
    id: 2,
    title: "Project Placeholder Alpha",
    description: "A modern web application built with React and Tailwind CSS demonstrating clean UI architecture and responsive design.",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80",
    tags: ["React", "Tailwind CSS", "JavaScript"],
    liveUrl: "#",
    githubUrl: "#"
  },
  {
    id: 3,
    title: "Project Placeholder Beta",
    description: "A secure digital dashboard interface focused on data visualization, user experience, and modern component design.",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=800&q=80",
    tags: ["Frontend", "UI/UX", "Security"],
    liveUrl: "#",
    githubUrl: "#"
  },
  {
    id: 4,
    title: "Project Placeholder Gamma",
    description: "An innovative digital tool exploring automation, efficiency, and streamlined user workflows.",
    image: "https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&w=800&q=80",
    tags: ["Web App", "Tools", "Responsive"],
    liveUrl: "#",
    githubUrl: "#"
  }
];

const Projects = () => {
  return (
    <section id="projects" className="py-24 bg-slate-950 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          subtitle="Portfolio"
          title="Featured Projects"
          description="Explore completed works, client projects, and digital solutions."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projectsData.map((project) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4 }}
              className={`bg-slate-900 border rounded-3xl overflow-hidden transition-all duration-300 shadow-xl group flex flex-col ${
                project.id === 1
                  ? 'md:col-span-2 lg:col-span-3 border-cyan-500/50 bg-gradient-to-br from-slate-900 via-slate-900 to-slate-950 shadow-cyan-500/10'
                  : 'border-slate-800 hover:border-cyan-500/50'
              }`}
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 h-full">
                {project.id === 1 ? (
                  <>
                    <div className="lg:col-span-5 relative aspect-video lg:aspect-auto overflow-hidden bg-slate-950">
                      <img
                        src="https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1200&q=80"
                        alt={project.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 min-h-[280px]"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent opacity-60 lg:hidden" />
                      <div className="absolute top-4 left-4 bg-cyan-500/25 border border-cyan-500/40 backdrop-blur-md px-3 py-1 rounded-full text-cyan-300 text-xs font-semibold uppercase tracking-wider">
                        Featured Client Project
                      </div>
                    </div>

                    <div className="lg:col-span-7 p-6 sm:p-10 flex flex-col justify-between">
                      <div>
                        <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                          <span className="text-cyan-400 text-xs font-semibold uppercase tracking-wider">Business Website / Web Development</span>
                          <span className="text-slate-400 text-xs font-mono">Bengaluru, India</span>
                        </div>
                        <h3 className="text-2xl sm:text-3xl font-black text-white mb-4 group-hover:text-cyan-400 transition-colors">
                          {project.title}
                        </h3>
                        <p className="text-slate-300 text-base leading-relaxed mb-6">
                          {project.description}
                        </p>

                        {project.highlights && (
                          <div className="mb-8 grid grid-cols-1 sm:grid-cols-2 gap-3 bg-slate-950/60 border border-slate-800/80 rounded-2xl p-5">
                            {project.highlights.map((highlight, hIndex) => (
                              <div key={hIndex} className="flex items-start gap-2.5">
                                <CheckCircle2 size={16} className="text-cyan-400 shrink-0 mt-0.5" />
                                <span className="text-slate-300 text-xs sm:text-sm">{highlight}</span>
                              </div>
                            ))}
                          </div>
                        )}
                      </div>

                      <div>
                        <div className="flex flex-wrap gap-2 mb-6">
                          {project.tags.map((tag) => (
                            <span key={tag} className="px-3 py-1 bg-slate-950 border border-slate-800 text-cyan-300 text-xs font-medium rounded-lg">
                              {tag}
                            </span>
                          ))}
                        </div>

                        <div className="flex items-center gap-4 pt-4 border-t border-slate-800">
                          <Button
                            href={project.liveUrl}
                            target={project.target}
                            rel={project.rel}
                            variant="primary"
                            className="py-3 px-8 text-sm font-bold shadow-cyan-500/20"
                          >
                            {project.buttonText} <ExternalLink size={16} />
                          </Button>
                        </div>
                      </div>
                    </div>
                  </>
                ) : (
                  <>
                    <div className="relative aspect-video overflow-hidden bg-slate-950">
                      <img
                        src={project.image}
                        alt={project.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent opacity-80" />
                    </div>

                    <div className="p-6 sm:p-8 flex flex-col flex-grow">
                      <h3 className="text-xl font-bold text-white mb-3 group-hover:text-cyan-400 transition-colors">
                        {project.title}
                      </h3>
                      <p className="text-slate-400 text-sm leading-relaxed mb-6 flex-grow">
                        {project.description}
                      </p>

                      <div className="flex flex-wrap gap-2 mb-6">
                        {project.tags.map((tag) => (
                          <span key={tag} className="px-3 py-1 bg-slate-950 border border-slate-800 text-slate-300 text-xs font-medium rounded-lg">
                            {tag}
                          </span>
                        ))}
                      </div>

                      <div className="flex items-center gap-4 pt-4 border-t border-slate-800">
                        <Button href={project.liveUrl} variant="primary" className="flex-1 py-2.5 text-xs sm:text-sm">
                          Live Demo <ExternalLink size={14} />
                        </Button>
                        <Button href={project.githubUrl} variant="secondary" className="flex-1 py-2.5 text-xs sm:text-sm">
                          GitHub <Github size={14} />
                        </Button>
                      </div>
                    </div>
                  </>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

// ==========================================
// SECTION 6: CERTIFICATIONS & ACHIEVEMENTS
// ==========================================

const certificationsData = [
  {
    id: 1,
    title: "Cybersecurity Essentials Placeholder",
    organization: "Issuing Organization Name",
    date: "2026",
    credentialUrl: "#"
  },
  {
    id: 2,
    title: "Web Development Bootcamp Placeholder",
    organization: "Issuing Organization Name",
    date: "2026",
    credentialUrl: "#"
  },
  {
    id: 3,
    title: "Digital Innovation & Tools Placeholder",
    organization: "Issuing Organization Name",
    date: "2026",
    credentialUrl: "#"
  }
];

const Certifications = () => {
  return (
    <section id="certifications" className="py-24 bg-slate-900/50 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          subtitle="Credentials"
          title="Certifications & Achievements"
          description="Professional recognitions and completed certifications. Editable placeholder structure."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {certificationsData.map((cert) => (
            <motion.div
              key={cert.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4 }}
              className="bg-slate-900 border border-slate-800 rounded-3xl p-8 hover:border-cyan-500/50 transition-all duration-300 shadow-xl flex flex-col justify-between"
            >
              <div>
                <div className="w-12 h-12 rounded-2xl bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 flex items-center justify-center mb-6">
                  <Award size={24} />
                </div>
                <h3 className="text-xl font-bold text-white mb-2">{cert.title}</h3>
                <p className="text-slate-400 text-sm mb-1">{cert.organization}</p>
                <p className="text-slate-500 text-xs font-mono mb-6">Issued: {cert.date}</p>
              </div>

              <div className="pt-4 border-t border-slate-800">
                <Button href={cert.credentialUrl} variant="outline" className="w-full justify-center py-2.5 text-sm">
                  View Certificate <ExternalLink size={14} />
                </Button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

// ==========================================
// SECTION 7: CONTACT ME
// ==========================================

const Contact = () => {
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
  const [formOpened, setFormOpened] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    const { name, email, subject, message } = formData;

    // Client-side validation: all fields must be filled with real content
    if (!name.trim() || !email.trim() || !subject.trim() || !message.trim()) return;
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) return;

    // Build a reliable mailto: fallback that pre-fills the recipient,
    // subject, and body with the visitor's entered details.
    const mailtoUrl =
      `mailto:${CONTACT_EMAIL}` +
      `?subject=${encodeURIComponent(`[Portfolio Contact] ${subject.trim()}`)}` +
      `&body=${encodeURIComponent(
        `Name: ${name.trim()}\nEmail: ${email.trim()}\n\nSubject: ${subject.trim()}\n\nMessage:\n${message.trim()}`
      )}`;

    // Open the visitor's default email application. If no client is configured,
    // the browser does nothing and the user is guided to send from their own app.
    window.location.href = mailtoUrl;
    setFormOpened(true);
  };

  return (
    <section id="contact" className="py-24 bg-slate-950 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          subtitle="Get in Touch"
          title="Let's Connect"
          description="Have a project in mind, want to discuss cybersecurity, or connect professionally? Send a message."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Contact Information */}
          <div className="lg:col-span-5 bg-slate-900 border border-slate-800 rounded-3xl p-8 sm:p-10 shadow-2xl flex flex-col justify-between">
            <div>
              <h3 className="text-2xl font-bold text-white mb-4">Contact Information</h3>
              <p className="text-slate-400 text-base leading-relaxed mb-8">
                Feel free to reach out through the form or directly via email and social channels.
              </p>

              <div className="space-y-6">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-2xl bg-slate-950 border border-slate-800 text-cyan-400 flex items-center justify-center shrink-0">
                    <Mail size={20} />
                  </div>
                  <div>
                    <p className="text-xs text-slate-400 font-medium">Email</p>
                    <a
                      href={`mailto:${CONTACT_EMAIL}`}
                      className="text-white font-semibold hover:text-cyan-400 transition-colors"
                    >
                      {CONTACT_EMAIL}
                    </a>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-2xl bg-slate-950 border border-slate-800 text-green-400 flex items-center justify-center shrink-0">
                    <Phone size={20} />
                  </div>
                  <div>
                    <p className="text-xs text-slate-400 font-medium">Phone</p>
                    <a
                      href={`tel:${CONTACT_PHONE}`}
                      className="text-white font-semibold hover:text-cyan-400 transition-colors"
                    >
                      +91 63673 36285
                    </a>
                  </div>
                </div>
              </div>

              {/* Prominent Chat on WhatsApp Button */}
              <div className="mt-8">
                <Button
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  variant="whatsapp"
                  className="w-full justify-center py-3.5 shadow-lg shadow-green-500/10"
                >
                  <MessageCircle size={18} /> Chat on WhatsApp
                </Button>
              </div>
            </div>

            <div className="mt-8 pt-8 border-t border-slate-800">
              <p className="text-slate-400 text-sm mb-4 font-medium">Social Channels</p>
              <div className="flex flex-col sm:flex-row gap-3">
                {[
                  { icon: <Instagram size={18} className="text-pink-400" />, href: INSTAGRAM_BRAND_URL, label: 'PATH FINDER Instagram', handle: '@path_finders0.10' },
                  { icon: <Instagram size={18} className="text-pink-500" />, href: INSTAGRAM_PERSONAL_URL, label: 'Virendra Singh Instagram', handle: '@virendrasingh_rajpurohit_' },
                  { icon: <MessageCircle size={18} className="text-green-400" />, href: WHATSAPP_URL, label: 'WhatsApp', handle: '+91 63673 36285' },
                ].map((social, index) => (
                  <a
                    key={index}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.label}
                    className="flex-1 flex items-center gap-3 p-3 rounded-2xl bg-slate-950 border border-slate-800 text-slate-300 hover:text-cyan-400 hover:border-cyan-500/50 transition-all"
                  >
                    <div className="w-9 h-9 rounded-xl bg-slate-900 flex items-center justify-center shrink-0">
                      {social.icon}
                    </div>
                    <div className="text-left overflow-hidden">
                      <p className="text-xs text-slate-400 leading-none">{social.label}</p>
                      <p className="text-xs font-bold text-white mt-0.5 truncate">{social.handle}</p>
                    </div>
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-7 bg-slate-900 border border-slate-800 rounded-3xl p-8 sm:p-10 shadow-2xl">
            {formOpened ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="h-full flex flex-col items-center justify-center text-center py-16"
              >
                <div className="w-16 h-16 rounded-full bg-cyan-500/10 text-cyan-400 border border-cyan-500/30 flex items-center justify-center mb-4">
                  <Mail size={32} />
                </div>
                <h3 className="text-2xl font-bold text-white mb-3">Your Email Application Is Opening</h3>
                <p className="text-slate-400 max-w-sm text-sm leading-relaxed">
                  A new email has been prepared in your default email application.
                  <br /><br />
                  <strong className="text-white">You must send the email from your own email application</strong> to complete your message to PATH FINDER.
                  <br />
                  <span className="text-slate-500">If nothing opened, ensure a mail client is set as default, or email us directly at <a href={`mailto:${CONTACT_EMAIL}`} className="text-cyan-400 hover:underline">{CONTACT_EMAIL}</a>.</span>
                </p>
                <div className="mt-8">
                  <Button variant="secondary" onClick={() => setFormOpened(false)}>
                    Edit My Message
                  </Button>
                </div>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium text-slate-300 mb-2">Your Name</label>
                    <input
                      id="name"
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="John Doe"
                      className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-white placeholder-slate-600 focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 transition-all"
                    />
                  </div>
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-slate-300 mb-2">Your Email</label>
                    <input
                      id="email"
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="john@example.com"
                      className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-white placeholder-slate-600 focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 transition-all"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="subject" className="block text-sm font-medium text-slate-300 mb-2">Subject</label>
                  <input
                    id="subject"
                    type="text"
                    required
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    placeholder="Project Inquiry / Cybersecurity Collaboration"
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-white placeholder-slate-600 focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 transition-all"
                  />
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-slate-300 mb-2">Message</label>
                  <textarea
                    id="message"
                    rows={5}
                    required
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Write your message here..."
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-white placeholder-slate-600 focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 transition-all resize-none"
                  />
                </div>

                <Button type="submit" variant="primary" className="w-full justify-center py-4">
                  Send Message <Send size={16} />
                </Button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

// ==========================================
// FOOTER
// ==========================================

const Footer = () => {
  return (
    <footer className="bg-slate-950 border-t border-slate-900 py-12 text-slate-400">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-left">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center text-white font-black text-sm">
            PF
          </div>
          <span className="font-black text-lg text-white tracking-wider">
            PATH <span className="text-cyan-400">FINDER</span>
          </span>
        </div>

        <p className="text-sm">
          &copy; {new Date().getFullYear()} PATH FINDER. Exploring Technology & Building Digital Possibilities.
        </p>

        <div className="flex gap-6 text-sm">
          <a href="#home" className="hover:text-cyan-400 transition-colors">Home</a>
          <a href="#about" className="hover:text-cyan-400 transition-colors">About</a>
          <a href="#contact" className="hover:text-cyan-400 transition-colors">Contact</a>
        </div>
      </div>
    </footer>
  );
};

// ==========================================
// MAIN APP COMPONENT
// ==========================================

export default function App() {
  useEffect(() => {
    document.title = "PATH FINDER — Cybersecurity & Web Development Portfolio";
    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
      metaDescription.setAttribute("content", "PATH FINDER is a personal digital brand representing technology, cybersecurity, web development, creativity, and continuous growth.");
    } else {
      const meta = document.createElement('meta');
      meta.name = "description";
      meta.content = "PATH FINDER is a personal digital brand representing technology, cybersecurity, web development, creativity, and continuous growth.";
      document.head.appendChild(meta);
    }
  }, []);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans selection:bg-cyan-500 selection:text-slate-950">
      <Navbar />
      <Hero />
      <About />
      <Skills />
      <Experience />
      <Projects />
      <Certifications />
      <Contact />
      <Footer />
    </div>
  );
}
