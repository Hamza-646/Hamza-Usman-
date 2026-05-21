import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  Code2,
  Github,
  Linkedin,
  Twitter,
  Mail,
  Phone,
  MapPin,
  ExternalLink,
  ChevronRight,
  Menu,
  X,
  FileText,
  Terminal,
  MousePointerClick,
  Download,
  BookOpen,
  Award,
  ArrowUp,
  Send,
  CheckCircle2,
  Calendar,
  Briefcase,
  HelpCircle,
  Sun,
  Moon,
  Laptop
} from "lucide-react";

import { portfolioData, Project, SkillCategory, Experience, Education } from "./portfolioData";
import DynamicIcon from "./components/IconRenderer";
import TypingHeading from "./components/TypingHeading";
import ThemeToggle from "./components/ThemeToggle";
import ResumeModal from "./components/ResumeModal";
import InstructionsModal from "./components/InstructionsModal";

export default function App() {
  const { personal, skillCategories, projects, experience, education, certifications } = portfolioData;

  // State controls
  const [activeSection, setActiveSection] = useState("home");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [projectFilter, setProjectFilter] = useState<string>("All");
  const [resumeOpen, setResumeOpen] = useState(false);
  const [guideOpen, setGuideOpen] = useState(false);
  const [showScrollTop, setShowScrollTop] = useState(false);

  // Project Detail Drawer / Modal State
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  // Contact Form Simulated State
  const [formState, setFormState] = useState({ name: "", email: "", subject: "", message: "" });
  const [formStatus, setFormStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [formFeedback, setFormFeedback] = useState("");

  // Set up intersection observer to mark active navigation section based on scroll offsets
  useEffect(() => {
    const handleScroll = () => {
      // Toggle 'Scroll to Top' button visibility
      if (window.scrollY > 400) {
        setShowScrollTop(true);
      } else {
        setShowScrollTop(false);
      }

      const sections = ["home", "about", "skills", "projects", "experience", "contact"];
      const scrollPosition = window.scrollY + 200;

      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Filter project cards helper
  const filteredProjects = projectFilter === "All"
    ? projects
    : projects.filter(p => p.category === projectFilter);

  // Dynamic list of unique project categories
  const categories = ["All", "Web App", "Mobile", "AI/Data Science", "Design/Other"];

  // Handle Form Submit (Simulates dynamic server action on client side)
  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formState.name || !formState.email || !formState.message) {
      setFormStatus("error");
      setFormFeedback("Please fill out all required fields before dispatching.");
      return;
    }

    setFormStatus("submitting");
    setFormFeedback("Transmitting secure endpoint logs...");

    // Simulated network delay
    setTimeout(() => {
      setFormStatus("success");
      setFormFeedback(`Thank you, ${formState.name}! Your message has been routed successfully. I will reach out shortly.`);
      // Reset form variables
      setFormState({ name: "", email: "", subject: "", message: "" });
    }, 1200);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormState(prev => ({ ...prev, [name]: value }));
  };

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      setMobileMenuOpen(false);
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-800 dark:text-slate-200 selection:bg-sky-500 selection:text-white transition-colors duration-200">
      
      {/* Dynamic Background Spotlights for a highly stylized design layout */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
        <div className="absolute top-0 left-1/4 w-[40rem] h-[40rem] rounded-full bg-sky-400/10 dark:bg-sky-500/5 blur-3xl" />
        <div className="absolute bottom-10 right-1/4 w-[50rem] h-[50rem] rounded-full bg-indigo-400/10 dark:bg-indigo-500/5 blur-3xl" />
      </div>

      {/* STICKY HEADER */}
      <header className="sticky top-0 z-40 w-full backdrop-blur-md bg-white/85 dark:bg-slate-950/80 border-b border-slate-200/60 dark:border-slate-800/60 transition-colors duration-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-18 flex items-center justify-between">
          
          {/* Brand Logo */}
          <motion.div
            initial={{ opacity: 0, x: -15 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex items-center gap-2 cursor-pointer font-display"
            onClick={() => scrollToSection("home")}
          >
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-500 to-sky-500 flex items-center justify-center shadow-lg shadow-indigo-500/15">
              <span className="font-extrabold text-white text-lg tracking-tight">AM</span>
            </div>
            <div className="hidden sm:block">
              <span className="font-extrabold text-slate-900 dark:text-white text-base tracking-tight leading-none block">
                {personal.name}
              </span>
              <span className="text-[10px] font-mono font-medium text-slate-500 dark:text-slate-400 uppercase tracking-widest block mt-0.5">
                Engine Portfolio
              </span>
            </div>
          </motion.div>

          {/* DESKTOP NAVIGATION BAR */}
          <nav className="hidden md:flex items-center gap-1.5">
            {["home", "about", "skills", "projects", "experience", "contact"].map((item) => (
              <button
                key={item}
                onClick={() => scrollToSection(item)}
                className={`px-3.5 py-1.5 rounded-lg text-sm font-medium capitalize transition-all cursor-pointer ${
                  activeSection === item
                    ? "bg-slate-100 dark:bg-slate-800 text-sky-600 dark:text-sky-400 shadow-sm"
                    : "text-slate-650 dark:text-slate-350 hover:bg-slate-50 dark:hover:bg-slate-900 hover:text-slate-900 dark:hover:text-white"
                }`}
              >
                {item}
              </button>
            ))}
          </nav>

          {/* UTILITIES & TRIGGERS */}
          <div className="flex items-center gap-2">
            
            {/* Guide Info Button */}
            <button
              onClick={() => setGuideOpen(true)}
              className="hidden lg:flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-slate-250 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:text-sky-600 dark:hover:text-sky-400 text-xs font-mono font-medium hover:border-sky-500/40 bg-white/50 dark:bg-slate-900/40 transition-all cursor-pointer"
              title="GitHub Deployment Instructions"
            >
              <Terminal size={14} className="animate-pulse text-sky-500" />
              <span>Deploy Guide</span>
            </button>

            {/* Light/Dark mode */}
            <ThemeToggle />

            {/* Call To Action Show Resume */}
            <button
              onClick={() => setResumeOpen(true)}
              className="hidden sm:flex items-center gap-1.5 px-4 py-2 text-xs font-bold font-display uppercase tracking-wider rounded-xl bg-slate-900 text-white dark:bg-white dark:text-slate-950 hover:bg-sky-600 dark:hover:bg-sky-400 hover:text-white dark:hover:text-slate-950 transition-all shadow-md shadow-slate-900/10 dark:shadow-none cursor-pointer"
            >
              <FileText size={13} />
              <span>Full Resume</span>
            </button>

            {/* Mobile menu trigger */}
            <button
              onClick={() => setMobileMenuOpen(prev => !prev)}
              className="md:hidden flex items-center justify-center w-10 h-10 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:text-sky-600 dark:hover:text-sky-400 transition-colors cursor-pointer"
              aria-label="Toggle Navigation Menu"
            >
              {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>

        {/* MOBILE NAVIGATION DRAWER */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.25, ease: "easeInOut" }}
              className="md:hidden border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 overflow-hidden"
            >
              <div className="px-4 py-4 space-y-1 bg-slate-50/50 dark:bg-slate-950/20">
                {["home", "about", "skills", "projects", "experience", "contact"].map((item) => (
                  <button
                    key={item}
                    onClick={() => scrollToSection(item)}
                    className={`block w-full text-left px-4 py-2.5 rounded-xl text-sm font-medium capitalize transition-colors cursor-pointer ${
                      activeSection === item
                        ? "bg-sky-50 dark:bg-sky-950/20 text-sky-600 dark:text-sky-400 font-bold"
                        : "text-slate-600 dark:text-slate-400 hover:bg-slate-100/50 dark:hover:bg-slate-900/50"
                    }`}
                  >
                    {item}
                  </button>
                ))}

                <div className="grid grid-cols-2 gap-2 pt-4 border-t border-slate-200/60 dark:border-slate-800/80">
                  <button
                    onClick={() => {
                      setMobileMenuOpen(false);
                      setGuideOpen(true);
                    }}
                    className="flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 font-mono text-xs cursor-pointer"
                  >
                    <Terminal size={12} />
                    <span>Deploy Guide</span>
                  </button>
                  <button
                    onClick={() => {
                      setMobileMenuOpen(false);
                      setResumeOpen(true);
                    }}
                    className="flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl bg-slate-900 text-white dark:bg-white dark:text-slate-950 font-display font-medium text-xs cursor-pointer"
                  >
                    <FileText size={12} />
                    <span>View Resume</span>
                  </button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* CORE APPLICATION CONTAINER */}
      <main className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8 py-12 md:py-16 lg:py-20 animate-fade-in">
        
        {/* ================= HERO SECTION ================= */}
        <section id="home" className="relative scroll-mt-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            
            {/* Left Texts Banner Bento Box */}
            <div className="lg:col-span-8 bg-gradient-to-br from-white via-white to-slate-50/55 dark:from-slate-900 dark:via-slate-900 dark:to-slate-950/80 border border-slate-200/80 dark:border-slate-800/70 rounded-3xl p-8 sm:p-10 shadow-sm flex flex-col justify-between space-y-8 relative overflow-hidden group">
              {/* Corner ambient dot card decor */}
              <div className="absolute top-0 right-0 w-32 h-32 bg-sky-500/5 dark:bg-sky-455/5 rounded-full blur-2xl pointer-events-none" />
              <div className="absolute bottom-0 left-0 w-44 h-44 bg-indigo-500/5 dark:bg-indigo-455/5 rounded-full blur-2xl pointer-events-none" />
              
              <div className="space-y-6">
                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-indigo-50 dark:bg-indigo-950/30 border border-indigo-100 dark:border-indigo-900/40 text-indigo-750 dark:text-indigo-400 font-mono text-[10px] sm:text-xs font-bold leading-none uppercase tracking-wide">
                  <span className="flex h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
                  <span>Open for freelance & full-time roles</span>
                </div>
                
                <div className="space-y-2">
                  <h1 className="font-display font-extrabold tracking-tight text-slate-950 dark:text-white text-4xl sm:text-5xl md:text-6xl leading-tight">
                    Hi, I am <br />
                    <span className="bg-gradient-to-r from-indigo-500 via-purple-500 to-sky-500 bg-clip-text text-transparent animate-gradient-fast">
                      {personal.name}
                    </span>
                  </h1>
                  
                  {/* Typing subtitle */}
                  <h2 className="text-xl sm:text-2xl md:text-3xl font-display font-medium text-slate-600 dark:text-slate-355 h-12 flex items-center justify-center lg:justify-start">
                    <span className="text-slate-400 dark:text-slate-500 font-light mr-2">I am a</span>
                    <TypingHeading strings={personal.titles} />
                  </h2>
                </div>

                <p className="text-slate-655 dark:text-slate-350 text-sm sm:text-base max-w-2xl leading-relaxed font-normal">
                  {personal.intro}
                </p>
              </div>

              {/* Anchors Actions */}
              <div className="flex flex-wrap items-center gap-3 pt-4">
                <button
                  onClick={() => scrollToSection("contact")}
                  className="px-6 py-3 rounded-xl bg-gradient-to-r from-indigo-500 to-sky-500 hover:from-indigo-600 hover:to-sky-600 text-white font-display font-bold text-xs uppercase tracking-wider transition-all shadow-md shadow-indigo-500/10 flex items-center gap-1.5 cursor-pointer"
                >
                  <Mail size={14} />
                  <span>Hire Me</span>
                </button>
                <button
                  onClick={() => setResumeOpen(true)}
                  className="px-6 py-3 rounded-xl border border-slate-250 dark:border-slate-800 bg-white/50 dark:bg-slate-900/50 text-slate-700 dark:text-slate-300 hover:text-sky-600 dark:hover:text-sky-400 font-display font-bold text-xs uppercase tracking-wider hover:border-sky-500/40 transition-all flex items-center gap-1.5 cursor-pointer shadow-xs"
                >
                  <FileText size={14} />
                  <span>View CV</span>
                </button>
                
                {/* Social icons */}
                <div className="h-8 w-[1px] bg-slate-200 dark:bg-slate-850 mx-2 hidden sm:block" />
                
                <div className="flex items-center gap-2 pr-2">
                  <a
                    href={personal.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2.5 rounded-xl bg-slate-100 dark:bg-slate-950 text-slate-600 dark:text-slate-400 hover:text-sky-600 dark:hover:text-sky-400 transition-all border border-slate-200/20 dark:border-slate-850 shadow-xs"
                    aria-label="GitHub Profile"
                  >
                    <Github size={16} />
                  </a>
                  <a
                    href={personal.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2.5 rounded-xl bg-slate-100 dark:bg-slate-955 text-slate-600 dark:text-slate-400 hover:text-sky-600 dark:hover:text-sky-400 transition-all border border-slate-200/20 dark:border-slate-850 shadow-xs"
                    aria-label="LinkedIn Profile"
                  >
                    <Linkedin size={16} />
                  </a>
                  {personal.twitterUrl && (
                    <a
                      href={personal.twitterUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2.5 rounded-xl bg-slate-100 dark:bg-slate-955 text-slate-600 dark:text-slate-400 hover:text-sky-600 dark:hover:text-sky-400 transition-all border border-slate-200/20 dark:border-slate-850 shadow-xs"
                      aria-label="Twitter Profile"
                    >
                      <Twitter size={16} />
                    </a>
                  )}
                </div>
              </div>
            </div>

            {/* Right Image/Avatar Bento Box */}
            <div className="lg:col-span-4 bg-gradient-to-br from-white to-slate-50/50 dark:from-slate-900 dark:to-slate-950/80 border border-slate-200/80 dark:border-slate-800/70 rounded-3xl p-6 shadow-sm flex flex-col justify-between items-center relative min-h-[400px]">
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950/85 via-slate-950/20 to-transparent p-5 text-white text-left z-10 w-full rounded-b-3xl">
                <span className="font-mono text-[9px] text-sky-400 font-bold tracking-widest uppercase block">
                  Coordinates Location
                </span>
                <span className="font-display font-semibold text-xs sm:text-sm flex items-center gap-1.5 mt-1">
                  <MapPin size={12} className="text-rose-500 shrink-0" />
                  {personal.location}
                </span>
              </div>

              <div className="relative w-full h-full min-h-[280px] rounded-2xl overflow-hidden bg-slate-100 dark:bg-slate-950 border border-slate-200/40 dark:border-slate-850 flex-1 flex md:flex-col">
                <img
                  src={personal.photoUrl}
                  alt={personal.name}
                  className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  referrerPolicy="no-referrer"
                />
              </div>
            </div>
          </div>
        </section>

        {/* ================= ABOUT SECTION ================= */}
        <section id="about" className="relative scroll-mt-24 space-y-6">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            
            {/* Biography details Bento Box */}
            <div className="lg:col-span-8 space-y-6 flex flex-col justify-between">
              <div className="bg-gradient-to-br from-white via-white to-slate-50/55 dark:from-slate-900 dark:via-slate-900 dark:to-slate-950/80 border border-slate-200/80 dark:border-slate-800/70 rounded-3xl p-8 shadow-sm space-y-5 flex-1 flex flex-col justify-center">
                <span className="font-mono text-[10px] sm:text-xs font-bold text-indigo-600 dark:text-indigo-400 tracking-widest uppercase block mb-1">
                  My Biography
                </span>
                <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-slate-950 dark:text-white leading-tight">
                  About My Creative Philosophy
                </h2>
                
                <p className="text-slate-600 dark:text-slate-350 leading-relaxed text-sm">
                  {personal.aboutBio}
                </p>
                
                <div className="bg-slate-50/70 dark:bg-slate-950/45 border border-slate-150 dark:border-slate-850/80 rounded-2xl p-5 mt-2">
                  <h4 className="font-display font-bold text-slate-900 dark:text-white mb-1.5 text-xs sm:text-sm flex items-center gap-2">
                    <Award size={15} className="text-sky-505" />
                    My Primary Objective
                  </h4>
                  <p className="text-slate-600 dark:text-slate-400 text-xs sm:text-sm leading-relaxed">
                    To constantly push boundaries at the intersection of aesthetic layout design and system engineering. I strive to model reusable backend codeflows alongside fluid, responsive layouts, delivering highly semantic websites that are accessible, maintainable, and remarkably fast.
                  </p>
                </div>
              </div>

              {/* Grid indicators for Achievements */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                {[
                  { value: "5+", label: "Years Practice" },
                  { value: "30+", label: "Projects Shipped" },
                  { value: "99%", label: "Web Vitals Speed" },
                  { value: "2k+", label: "GitHub Commits" }
                ].map((stat, idx) => (
                  <div key={idx} className="bg-gradient-to-br from-white to-slate-50/40 dark:from-slate-900 dark:to-slate-950/80 border border-slate-200/80 dark:border-slate-800/70 rounded-2xl p-4 text-center shadow-xs">
                    <span className="font-display font-extrabold text-2xl sm:text-3xl text-sky-600 dark:text-sky-400 block">
                      {stat.value}
                    </span>
                    <span className="text-[9px] text-slate-500 dark:text-slate-400 uppercase mt-1 font-mono block tracking-wider font-semibold">
                      {stat.label}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Structured Credentials Panel Bento Box */}
            <div className="lg:col-span-4 bg-gradient-to-br from-white via-white to-slate-50/55 dark:from-slate-900 dark:via-slate-900 dark:to-slate-950/80 border border-slate-200/80 dark:border-slate-800/70 rounded-3xl p-8 shadow-sm flex flex-col justify-between space-y-6">
              <div>
                <h3 className="font-display font-bold text-slate-900 dark:text-white border-b border-slate-100 dark:border-slate-800 pb-3 text-[10px] sm:text-xs tracking-widest uppercase">
                  Technical Blueprint
                </h3>
                
                <div className="space-y-4 pt-4 text-[11px] sm:text-xs font-mono">
                  {[
                    { label: "Current Title", val: personal.titles[0] },
                    { label: "Primary Email", val: personal.email, link: `mailto:${personal.email}` },
                    { label: "Available Roles", val: "Freelance / Full-Time" },
                    { label: "Base Location", val: personal.location },
                    { label: "Code Prefs", val: "TypeScript, SCSS, SQL" }
                  ].map((row, idx) => (
                    <div key={idx} className="flex flex-col gap-1">
                      <span className="text-slate-400 uppercase tracking-widest text-[9px] font-semibold">{row.label}</span>
                      {row.link ? (
                        <a href={row.link} className="text-sky-600 dark:text-sky-400 font-bold hover:underline truncate text-xs sm:text-sm">
                          {row.val}
                        </a>
                      ) : (
                        <span className="text-slate-800 dark:text-slate-200 font-bold truncate text-xs sm:text-sm">
                          {row.val}
                        </span>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              <button
                onClick={() => setResumeOpen(true)}
                className="w-full py-3 px-4 rounded-xl bg-slate-900 text-white dark:bg-white dark:text-slate-955 font-display font-bold text-xs uppercase tracking-wider hover:bg-sky-500 dark:hover:bg-sky-400 hover:text-white dark:hover:text-slate-950 transition-all flex items-center justify-center gap-2 cursor-pointer shadow-sm"
              >
                <Download size={14} />
                <span>Simulate Resume Pull</span>
              </button>
            </div>
          </div>
        </section>

        {/* ================= SKILLS SECTION ================= */}
        <section id="skills" className="relative scroll-mt-24 space-y-6">
          
          <div className="bg-gradient-to-br from-indigo-50/30 via-white to-slate-50/40 dark:from-slate-900 dark:via-slate-900 dark:to-slate-955/60 border border-slate-200/80 dark:border-slate-800/60 rounded-3xl p-8 shadow-sm">
            <div className="max-w-2xl text-left mb-8 space-y-1">
              <span className="font-mono text-[10px] sm:text-xs font-bold text-indigo-600 dark:text-indigo-400 tracking-widest uppercase block">
                Core Competencies
              </span>
              <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-slate-950 dark:text-white">
                My Engineering Stack
              </h2>
              <p className="text-slate-500 dark:text-slate-400 text-xs sm:text-sm max-w-xl">
                A breakdown of categorized technologies and toolsets that I map daily across production workspaces.
              </p>
            </div>

            {/* Categorized Parallel Lists in beautiful bento grid cells */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {skillCategories.map((category, catIdx) => (
                <div
                  key={catIdx}
                  className="bg-white/85 dark:bg-slate-950/60 border border-slate-150 dark:border-slate-850/80 rounded-2xl p-6 shadow-xs flex flex-col justify-between group hover:border-sky-500/30 dark:hover:border-sky-400/30 transition-all duration-300"
                >
                  <div>
                    <h3 className="font-display font-bold text-sm sm:text-base text-slate-900 dark:text-white border-b border-slate-100 dark:border-slate-850 pb-3 mb-5 uppercase tracking-wide">
                      {category.title}
                    </h3>

                    <div className="space-y-4">
                      {category.skills.map((skill, skillIdx) => (
                        <div key={skillIdx} className="space-y-1.5 group/skill">
                          <div className="flex items-center justify-between text-xs">
                            <div className="flex items-center gap-1.5 text-slate-700 dark:text-slate-300 font-medium">
                              <DynamicIcon name={skill.iconName} className="text-sky-500 dark:text-sky-400 group-hover/skill:scale-110 transition-transform duration-200" size={13} />
                              <span>{skill.name}</span>
                            </div>
                            <span className="font-mono font-medium text-slate-500 dark:text-slate-400">
                              {skill.level}%
                            </span>
                          </div>
                          {/* Progress indicator bar */}
                          <div className="h-2 w-full bg-slate-100 dark:bg-slate-850 rounded-full overflow-hidden">
                            <motion.div
                              initial={{ width: 0 }}
                              whileInView={{ width: `${skill.level}%` }}
                              viewport={{ once: true }}
                              transition={{ duration: 1, delay: skillIdx * 0.05 }}
                              className="h-full bg-gradient-to-r from-indigo-505 to-sky-500 rounded-full"
                            />
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="mt-6 pt-4 border-t border-slate-100 dark:border-slate-850 text-[10px] font-mono text-slate-400 flex items-center gap-2">
                    <span className="h-1.5 w-1.5 rounded-full bg-sky-500" />
                    <span>Actively tracking metrics</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ================= PROJECTS SECTION ================= */}
        <section id="projects" className="relative scroll-mt-24 space-y-6">
          
          <div className="bg-gradient-to-br from-indigo-50/10 via-white to-slate-50/40 dark:from-slate-900 dark:via-slate-900 dark:to-slate-955/60 border border-slate-200/80 dark:border-slate-800/60 rounded-3xl p-6 sm:p-8 shadow-sm space-y-6">
            
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-slate-150 dark:border-slate-850/80 pb-6">
              <div className="text-left space-y-1">
                <span className="font-mono text-[10px] sm:text-xs font-bold text-indigo-600 dark:text-indigo-400 tracking-widest uppercase block text-left">
                  Visual Works
                </span>
                <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-slate-950 dark:text-white text-left">
                  Featured Projects Showcase
                </h2>
              </div>

              {/* Filtering tab controls */}
              <div className="flex flex-wrap items-center gap-1.5 bg-slate-100 dark:bg-slate-950 border border-slate-205/60 dark:border-slate-850 p-1.5 rounded-2xl self-start md:self-end">
                {categories.map((catSpec) => (
                  <button
                    key={catSpec}
                    onClick={() => setProjectFilter(catSpec)}
                    className={`px-3 py-1.5 rounded-xl text-[10px] sm:text-xs font-bold tracking-wide transition-all uppercase cursor-pointer ${
                      projectFilter === catSpec
                        ? "bg-white dark:bg-slate-850 text-indigo-600 dark:text-sky-400 shadow-sm border border-slate-200/30 dark:border-slate-800 animate-fade-in"
                        : "text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200"
                    }`}
                  >
                    {catSpec === "Design/Other" ? "Other" : catSpec}
                  </button>
                ))}
              </div>
            </div>

            {/* Project List Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              <AnimatePresence mode="popLayout">
                {filteredProjects.map((p, idx) => (
                  <motion.div
                    layout
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ duration: 0.3 }}
                    key={p.id}
                    className="group bg-white dark:bg-slate-955 border border-slate-180 dark:border-slate-855 rounded-2xl overflow-hidden shadow-xs hover:shadow-lg hover:border-sky-500/35 dark:hover:border-sky-450/35 transition-all duration-300 flex flex-col justify-between min-h-[440px]"
                  >
                    <div>
                      {/* Visual Project Cover */}
                      <div className="relative aspect-video overflow-hidden bg-slate-50 dark:bg-slate-950 border-b border-slate-100 dark:border-slate-900">
                        <img
                          src={p.imageUrl}
                          alt={p.title}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                          referrerPolicy="no-referrer"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-slate-955/75 via-slate-955/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
                          <button
                            onClick={() => setSelectedProject(p)}
                            className="px-3.5 py-1.5 rounded-xl bg-sky-500 text-white font-display font-bold text-[10px] uppercase tracking-wider hover:bg-sky-600 transition-colors flex items-center gap-1 cursor-pointer"
                          >
                            <MousePointerClick size={12} />
                            <span>Inspect Concept</span>
                          </button>
                        </div>
                        <span className="absolute top-3 left-3 px-2.5 py-1 rounded-lg bg-slate-950/75 text-white backdrop-blur-md text-[9px] font-bold uppercase tracking-wider">
                          {p.category}
                        </span>
                      </div>

                      {/* Descriptives */}
                      <div className="p-5 space-y-3">
                        <h3 className="font-display font-extrabold text-slate-900 dark:text-white text-base group-hover:text-indigo-600 dark:group-hover:text-sky-400 transition-colors leading-tight">
                          {p.title}
                        </h3>
                        <p className="text-slate-600 dark:text-slate-400 text-xs leading-relaxed line-clamp-3 font-normal">
                          {p.description}
                        </p>

                        {/* Tech badges */}
                        <div className="flex flex-wrap gap-1 pt-2">
                          {p.techStack.map((tech, techIdx) => (
                            <span
                              key={techIdx}
                              className="text-[9px] font-mono px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-900 text-slate-500 dark:text-slate-400 border border-slate-150 dark:border-slate-850/60 font-semibold"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>

                    {/* Footers triggers */}
                    <div className="px-5 py-4 bg-slate-50/50 dark:bg-slate-900/20 border-t border-slate-100 dark:border-slate-900 flex items-center justify-between">
                      <button
                        onClick={() => setSelectedProject(p)}
                        className="text-xs text-indigo-600 dark:text-sky-400 font-bold font-mono flex items-center gap-1 hover:underline cursor-pointer"
                      >
                        <span>Specs & Metrics</span>
                        <ChevronRight size={13} />
                      </button>

                      <div className="flex items-center gap-3">
                        <a
                          href={p.githubUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="p-1 rounded text-slate-400 hover:text-slate-900 dark:hover:text-white transition-colors"
                          title="View Repository"
                        >
                          <Github size={15} />
                        </a>
                        <a
                          href={p.liveUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="p-1 rounded text-slate-400 hover:text-sky-500 dark:hover:text-sky-400 transition-colors"
                          title="Live Demonstration"
                        >
                          <ExternalLink size={14} />
                        </a>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          </div>
        </section>

        {/* ================= EXPERIENCE TIMELINE SECTION ================= */}
        <section id="experience" className="relative scroll-mt-24 space-y-6">
          
          <div className="bg-gradient-to-br from-indigo-55/10 to-slate-50/40 dark:from-slate-900 dark:to-slate-955/65 border border-slate-200/80 dark:border-slate-800/70 rounded-3xl p-6 sm:p-10 shadow-sm space-y-6">
            <div className="text-left border-b border-slate-150 dark:border-slate-850/80 pb-6">
              <span className="font-mono text-[10px] sm:text-xs font-bold text-indigo-600 dark:text-indigo-400 tracking-widest uppercase block mb-1">
                Path & Direction
              </span>
              <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-slate-950 dark:text-white">
                Work History Timeline
              </h2>
            </div>

            <div className="relative border-l border-slate-200 dark:border-slate-800 ml-3.5 space-y-12 pt-4">
              {experience.map((exp, expIdx) => (
                <div key={exp.id} className="relative pl-8 group">
                  
                  {/* Visual Circle Indicator */}
                  <span className="absolute left-0 top-1.5 -translate-x-[50%] flex items-center justify-center w-7 h-7 rounded-full bg-white dark:bg-slate-950 border-2 border-slate-300 dark:border-slate-800 group-hover:border-sky-505 transition-colors">
                    <span className="h-2 w-2 rounded-full bg-slate-300 dark:bg-slate-700 group-hover:bg-sky-500 transition-colors" />
                  </span>

                  {/* Card Context */}
                  <div className="space-y-4">
                    <div className="flex flex-col md:flex-row md:items-baseline justify-between gap-1.5">
                      <div className="space-y-1">
                        <h3 className="font-display font-extrabold text-base sm:text-lg text-slate-950 dark:text-white flex flex-wrap items-center gap-x-2 gap-y-1">
                          <span>{exp.role}</span>
                          <span className="text-slate-400 dark:text-slate-500 text-xs sm:text-sm font-normal">at</span>
                          <span className="text-indigo-600 dark:text-indigo-400 font-medium">{exp.company}</span>
                        </h3>
                        
                        {/* Secondary metrics */}
                        <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs font-mono text-slate-550">
                          <span className="flex items-center gap-1 font-semibold text-slate-655 dark:text-slate-350">
                            <Briefcase size={12} />
                            {exp.type}
                          </span>
                          <span className="flex items-center gap-1">
                            <MapPin size={11} />
                            {exp.location}
                          </span>
                        </div>
                      </div>

                      <span className="px-3 py-1 bg-slate-100 dark:bg-slate-900 border border-slate-200/40 dark:border-slate-800 text-slate-600 dark:text-slate-400 font-mono text-xs font-bold rounded-lg self-start md:self-center shrink-0">
                        {exp.period}
                      </span>
                    </div>

                    <ul className="list-disc list-outside pl-4 space-y-2 text-slate-655 dark:text-slate-350 text-xs sm:text-sm pr-2">
                      {exp.description.map((bullet, bulletIdx) => (
                        <li key={bulletIdx} className="leading-relaxed font-normal">
                          {bullet}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ================= ACADEMICS & RECOGNITIONS ================= */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 scroll-mt-24">
          
          {/* Left Academics card */}
          <div className="lg:col-span-7 bg-gradient-to-br from-white via-white to-slate-50/55 dark:from-slate-900 dark:via-slate-900 dark:to-slate-950/80 border border-slate-200/80 dark:border-slate-800/70 rounded-3xl p-6 sm:p-8 shadow-sm flex flex-col justify-between space-y-6 animate-fade-in-up">
            <div>
              <div className="pb-3 border-b border-slate-150 dark:border-slate-850 mb-6">
                <span className="font-mono text-[10px] sm:text-xs font-bold text-indigo-600 dark:text-indigo-400 tracking-widest uppercase block mb-1">
                  Background Education
                </span>
                <h3 className="font-display font-extrabold text-xl sm:text-2xl text-slate-950 dark:text-white flex items-center gap-2">
                  <BookOpen size={20} className="text-sky-500" />
                  Degrees & Academics
                </h3>
              </div>

              <div className="space-y-6">
                {education.map((edu) => (
                  <div
                    key={edu.id}
                    className="p-5 rounded-2xl bg-slate-50/65 dark:bg-slate-955/40 border border-slate-155 dark:border-slate-850"
                  >
                    <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
                      <h4 className="font-display font-extrabold text-slate-905 dark:text-white text-base">
                        {edu.degree}
                      </h4>
                      <span className="text-xs font-mono text-slate-500 shrink-0">{edu.period}</span>
                    </div>
                    <p className="text-sky-600 dark:text-sky-400 font-mono text-xs font-bold mt-1">
                      {edu.institution} {edu.grade && `• Cumulative Grade: ${edu.grade}`}
                    </p>
                    <p className="text-slate-655 dark:text-slate-400 text-xs sm:text-sm mt-3 leading-relaxed">
                      {edu.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Certifications card */}
          <div className="lg:col-span-5 bg-gradient-to-br from-white via-white to-slate-50/55 dark:from-slate-900 dark:via-slate-900 dark:to-slate-955/80 border border-slate-200/80 dark:border-slate-800/70 rounded-3xl p-6 sm:p-8 shadow-sm flex flex-col justify-between space-y-6">
            <div>
              <div className="pb-3 border-b border-slate-150 dark:border-slate-850 mb-6">
                <span className="font-mono text-[10px] sm:text-xs font-bold text-indigo-600 dark:text-indigo-400 tracking-widest uppercase block mb-1">
                  External Badges
                </span>
                <h3 className="font-display font-extrabold text-xl sm:text-2xl text-slate-950 dark:text-white flex items-center gap-2">
                  <Award size={20} className="text-indigo-505" />
                  Certifications
                </h3>
              </div>

              <div className="grid grid-cols-1 gap-4">
                {certifications.map((cert) => (
                  <div
                    key={cert.id}
                    className="p-5 rounded-2xl bg-slate-50/65 dark:bg-slate-955/40 border border-slate-150 dark:border-slate-850/80 flex items-center justify-between group hover:border-sky-505/50 transition-colors"
                  >
                    <div className="space-y-1">
                      <h4 className="font-display font-bold text-slate-900 dark:text-white text-xs sm:text-sm leading-tight group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                        {cert.name}
                      </h4>
                      <p className="text-[11px] font-mono text-slate-505 dark:text-slate-405">
                        Issued by <span className="text-slate-800 dark:text-slate-300 font-semibold">{cert.issuer}</span> • {cert.issueDate}
                      </p>
                    </div>
                    
                    {cert.credentialUrl && (
                      <a
                        href={cert.credentialUrl}
                        className="p-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-400 hover:text-indigo-500 dark:hover:text-indigo-400 transition-colors shrink-0"
                        aria-label="Verify credential"
                        title="Verify Badge"
                      >
                        <ExternalLink size={14} />
                      </a>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ================= CONTACT SECTION ================= */}
        <section id="contact" className="relative scroll-mt-24 space-y-6">
          
          <div className="bg-gradient-to-br from-indigo-50/10 via-white to-slate-50/40 dark:from-slate-900 dark:via-slate-900 dark:to-slate-950/70 border border-slate-200/80 dark:border-slate-800/60 rounded-3xl p-6 sm:p-10 shadow-sm space-y-8">
            <div className="text-left border-b border-slate-150 dark:border-slate-850 pb-6 font-normal">
              <span className="font-mono text-[10px] sm:text-xs font-bold text-indigo-600 dark:text-indigo-400 tracking-widest uppercase block mb-1">
                Connect Pipeline
              </span>
              <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-slate-950 dark:text-white leading-tight">
                Initiate Secure Inquiry
              </h2>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              
              {/* Direct Coordinates Column */}
              <div className="lg:col-span-12 xl:col-span-5 space-y-6">
                <div className="bg-white/85 dark:bg-slate-955/40 border border-slate-150 dark:border-slate-850/80 rounded-2xl p-6 shadow-xs space-y-6">
                  
                  <h3 className="font-display font-extrabold text-sm sm:text-base text-slate-900 dark:text-white">
                    Direct Contact Metrics
                  </h3>

                <div className="space-y-4 text-sm font-sans">
                  
                  {/* Email */}
                  <div className="flex items-start gap-3.5">
                    <span className="flex items-center justify-center w-10 h-10 rounded-xl bg-indigo-50 dark:bg-indigo-950/40 text-indigo-600 dark:text-indigo-400 shrink-0">
                      <Mail size={16} />
                    </span>
                    <div className="space-y-0.5 min-w-0">
                      <span className="font-mono text-[10px] text-slate-400 uppercase tracking-widest block">
                        Direct Inbox
                      </span>
                      <a href={`mailto:${personal.email}`} className="font-bold text-slate-800 dark:text-slate-200 hover:underline hover:text-sky-500 truncate block">
                        {personal.email}
                      </a>
                    </div>
                  </div>

                  {/* Phone */}
                  {personal.phone && (
                    <div className="flex items-start gap-3.5">
                      <span className="flex items-center justify-center w-10 h-10 rounded-xl bg-sky-50 dark:bg-sky-950/40 text-sky-600 dark:text-sky-400 shrink-0">
                        <Phone size={16} />
                      </span>
                      <div className="space-y-0.5">
                        <span className="font-mono text-[10px] text-slate-400 uppercase tracking-widest block">
                          Secure Line
                        </span>
                        <a href={`tel:${personal.phone}`} className="font-bold text-slate-800 dark:text-slate-200 hover:underline hover:text-sky-500">
                          {personal.phone}
                        </a>
                      </div>
                    </div>
                  )}

                  {/* Location MapPin */}
                  <div className="flex items-start gap-3.5">
                    <span className="flex items-center justify-center w-10 h-10 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 text-emerald-650 dark:text-emerald-450 shrink-0">
                      <MapPin size={16} />
                    </span>
                    <div className="space-y-0.5">
                      <span className="font-mono text-[10px] text-slate-400 uppercase tracking-widest block">
                        Coordinates
                      </span>
                      <span className="font-bold text-slate-850 dark:text-slate-200 block">
                        {personal.location}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="border-t border-slate-100 dark:border-slate-800 pt-6 space-y-3">
                  <h4 className="font-mono text-[11px] font-bold text-slate-400 uppercase tracking-wider block">
                    Public Channels
                  </h4>
                  
                  <div className="flex flex-wrap gap-2">
                    {[
                      { icon: <Github size={15} />, label: "GitHub", url: personal.githubUrl },
                      { icon: <Linkedin size={15} />, label: "LinkedIn", url: personal.linkedinUrl },
                      ...(personal.twitterUrl ? [{ icon: <Twitter size={15} />, label: "Twitter", url: personal.twitterUrl }] : []),
                      ...(personal.mediumUrl ? [{ icon: <Laptop size={15} />, label: "Medium", url: personal.mediumUrl }] : [])
                    ].map((link, idx) => (
                      <a
                        key={idx}
                        href={link.url}
                        target="_blank"
                        rel="noreferrer"
                        className="flex items-center gap-1.5 px-3 py-2 text-xs font-semibold rounded-lg bg-slate-50 dark:bg-slate-800 hover:bg-sky-500 hover:text-white dark:hover:bg-sky-400 dark:hover:text-slate-950 text-slate-650 dark:text-slate-350 transition-all font-display"
                      >
                        {link.icon}
                        <span>{link.label}</span>
                      </a>
                    ))}
                  </div>
                </div>
              </div>

              {/* Instant Developer Deploy Guide Reminder */}
              <div className="bg-gradient-to-br from-indigo-900 to-slate-900 text-slate-100 rounded-2xl p-6 border border-slate-800 shadow-sm space-y-4 text-left">
                <div className="flex items-center gap-2">
                  <Terminal className="text-sky-400 animate-pulse" size={18} />
                  <h4 className="font-display font-extrabold text-sm uppercase tracking-wide">
                    Fast GitHub Deploy
                  </h4>
                </div>
                <p className="text-xs text-slate-300 leading-relaxed leading-normal">
                  Want to easily deploy this premium template onto your custom GitHub Pages domain for recruiters to inspect? Click on the guide below:
                </p>
                <button
                  onClick={() => setGuideOpen(true)}
                  className="w-full py-2 px-3 border border-slate-750 hover:bg-slate-800 text-sky-400 hover:text-sky-300 rounded-xl font-mono text-xs font-bold transition-all cursor-pointer"
                >
                  Inspect Git instructions
                </button>
              </div>
            </div>

            {/* Inquire React validated Dispatcher Form */}
            <div className="lg:col-span-7 bg-white dark:bg-slate-900 border border-slate-200/60 dark:border-slate-800 rounded-2xl p-6 md:p-8 shadow-sm">
              <form onSubmit={handleContactSubmit} className="space-y-5">
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Name */}
                  <div className="space-y-1.5">
                    <label htmlFor="name-input" className="block text-xs font-semibold uppercase font-mono text-slate-500 dark:text-slate-400">
                      Your Identity *
                    </label>
                    <input
                      id="name-input"
                      type="text"
                      name="name"
                      required
                      value={formState.name}
                      onChange={handleInputChange}
                      placeholder="e.g. John Doe"
                      disabled={formStatus === "submitting"}
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-800 text-sm bg-slate-50 dark:bg-slate-950 focus:bg-white dark:focus:bg-slate-950 focus:border-sky-500 focus:outline-none focus:ring-1 focus:ring-sky-500 transition-colors disabled:opacity-50"
                    />
                  </div>

                  {/* Email */}
                  <div className="space-y-1.5">
                    <label htmlFor="email-input" className="block text-xs font-semibold uppercase font-mono text-slate-500 dark:text-slate-400">
                      Inquire Address *
                    </label>
                    <input
                      id="email-input"
                      type="email"
                      name="email"
                      required
                      value={formState.email}
                      onChange={handleInputChange}
                      placeholder="e.g. john@company.com"
                      disabled={formStatus === "submitting"}
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-800 text-sm bg-slate-50 dark:bg-slate-950 focus:bg-white dark:focus:bg-slate-950 focus:border-sky-500 focus:outline-none focus:ring-1 focus:ring-sky-500 transition-colors disabled:opacity-50"
                    />
                  </div>
                </div>

                {/* Subject */}
                <div className="space-y-1.5">
                  <label htmlFor="subject-input" className="block text-xs font-semibold uppercase font-mono text-slate-500 dark:text-slate-400">
                    Topic Objective
                  </label>
                  <input
                    id="subject-input"
                    type="text"
                    name="subject"
                    value={formState.subject}
                    onChange={handleInputChange}
                    placeholder="e.g. Architectural Project Collaboration"
                    disabled={formStatus === "submitting"}
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-800 text-sm bg-slate-50 dark:bg-slate-950 focus:bg-white dark:focus:bg-slate-950 focus:border-sky-500 focus:outline-none focus:ring-1 focus:ring-sky-500 transition-colors disabled:opacity-50"
                  />
                </div>

                {/* Message Body */}
                <div className="space-y-1.5">
                  <label htmlFor="message-input" className="block text-xs font-semibold uppercase font-mono text-slate-500 dark:text-slate-400">
                    Transmission Content *
                  </label>
                  <textarea
                    id="message-input"
                    name="message"
                    required
                    rows={5}
                    value={formState.message}
                    onChange={handleInputChange}
                    placeholder="Write your brief proposal or coordinates details here..."
                    disabled={formStatus === "submitting"}
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-800 text-sm bg-slate-50 dark:bg-slate-950 focus:bg-white dark:focus:bg-slate-950 focus:border-sky-500 focus:outline-none focus:ring-1 focus:ring-sky-500 transition-colors disabled:opacity-50 resize-y"
                  />
                </div>

                {/* Response feedback banner */}
                <AnimatePresence>
                  {formFeedback && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      className={`p-4 rounded-xl text-xs font-medium leading-relaxed ${
                        formStatus === "success"
                          ? "bg-emerald-50 dark:bg-emerald-950/20 border border-emerald-500/20 text-emerald-800 dark:text-emerald-300"
                          : formStatus === "error"
                          ? "bg-rose-50 dark:bg-rose-950/20 border border-rose-500/20 text-rose-800 dark:text-rose-300"
                          : "bg-indigo-50 dark:bg-indigo-950/20 border border-indigo-500/10 text-indigo-800 dark:text-indigo-300 animate-pulse"
                      }`}
                    >
                      <div className="flex items-center gap-2">
                        {formStatus === "success" && <CheckCircle2 size={14} className="shrink-0" />}
                        <span>{formFeedback}</span>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                <button
                  type="submit"
                  disabled={formStatus === "submitting"}
                  className="w-full py-3.5 px-4 rounded-xl bg-gradient-to-r from-indigo-500 to-sky-500 hover:from-indigo-600 hover:to-sky-600 text-white font-display font-extrabold text-xs uppercase tracking-wider transition-all disabled:opacity-75 flex items-center justify-center gap-2 shadow-md shadow-indigo-500/15 cursor-pointer"
                >
                  <Send size={13} />
                  <span>{formStatus === "submitting" ? "Transmitting..." : "Dispatch secure log"}</span>
                </button>
              </form>
            </div>
          </div>
          </div>
        </section>
      </main>

      {/* ================= FOOTER ================= */}
      <footer className="mt-20 sm:mt-32 border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 py-10 transition-colors duration-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-6">
          
          <div className="flex items-center gap-2 cursor-pointer" onClick={() => scrollToSection("home")}>
            <div className="w-8 h-8 rounded-lg bg-slate-900 border dark:border-slate-800 flex items-center justify-center">
              <span className="font-extrabold text-white text-sm">AM</span>
            </div>
            <span className="text-xs font-mono font-bold tracking-tight text-slate-550 dark:text-slate-400">
              © 2026 {personal.name}
            </span>
          </div>

          {/* Quick navigational links */}
          <div className="flex flex-wrap items-center justify-center gap-y-2 gap-x-5 text-xs font-mono">
            {["home", "about", "skills", "projects", "experience", "contact"].map((item) => (
              <button
                key={item}
                onClick={() => scrollToSection(item)}
                className="text-slate-500 hover:text-sky-500 transition-colors capitalize cursor-pointer font-medium"
              >
                {item}
              </button>
            ))}
          </div>

          {/* Core action return to top */}
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className={`p-2.5 rounded-xl border border-slate-200 dark:border-slate-800 text-slate-505 dark:text-slate-405 hover:text-sky-500 dark:hover:text-sky-400 hover:border-sky-500/35 transition-all cursor-pointer ${
              showScrollTop ? "opacity-100" : "opacity-0 cursor-default"
            }`}
            title="Scroll back to zenith"
            aria-hidden={!showScrollTop}
          >
            <ArrowUp size={16} />
          </button>
        </div>
      </footer>

      {/* PROJECT DETAILS SPECIFICATION DRAWER / OVERLAY */}
      <AnimatePresence>
        {selectedProject && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-md overflow-y-auto">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 15 }}
              className="bg-white dark:bg-slate-900 rounded-2xl w-full max-w-2xl overflow-hidden shadow-2xl border border-slate-200/50 dark:border-slate-850"
            >
              {/* Cover */}
              <div className="relative aspect-video bg-slate-100 dark:bg-slate-950">
                <img
                  src={selectedProject.imageUrl}
                  alt={selectedProject.title}
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
                <button
                  onClick={() => setSelectedProject(null)}
                  className="absolute right-3 top-3 p-1.5 rounded-lg bg-slate-900/70 hover:bg-slate-900/95 backdrop-blur-md text-white transition-colors cursor-pointer"
                  aria-label="Close details"
                >
                  <X size={16} />
                </button>
                <span className="absolute bottom-3 left-3 px-2.5 py-1 rounded-md bg-slate-950/75 text-white backdrop-blur-md text-[10px] font-bold tracking-wider uppercase">
                  {selectedProject.category}
                </span>
              </div>

              {/* Details and Specs */}
              <div className="p-6 space-y-4">
                <h3 className="font-display font-extrabold text-2xl text-slate-950 dark:text-white leading-tight">
                  {selectedProject.title}
                </h3>

                <p className="text-slate-600 dark:text-slate-350 text-sm leading-relaxed">
                  {selectedProject.longDescription || selectedProject.description}
                </p>

                {/* Full technology tags */}
                <div className="space-y-1.5">
                  <h4 className="text-xs font-mono font-bold text-slate-400 uppercase tracking-widest block">
                    Target Tech-Stack
                  </h4>
                  <div className="flex flex-wrap gap-1.5">
                    {selectedProject.techStack.map((tech, i) => (
                      <span
                        key={i}
                        className="text-xs font-mono px-2.5 py-1 rounded bg-slate-50 dark:bg-slate-800 text-slate-650 dark:text-slate-350 border border-slate-200/20 dark:border-slate-700/60"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Spec footer targets */}
                <div className="pt-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-end gap-3.5">
                  <a
                    href={selectedProject.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-mono font-bold border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:text-sky-600 dark:hover:text-sky-400 bg-white/50 dark:bg-slate-900/40 transition-all"
                  >
                    <Github size={14} />
                    <span>View Repository</span>
                  </a>
                  <a
                    href={selectedProject.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-mono font-bold bg-slate-900 text-white dark:bg-white dark:text-slate-950 hover:bg-sky-500 dark:hover:bg-sky-400 hover:text-white dark:hover:text-slate-950 transition-all"
                  >
                    <ExternalLink size={13} />
                    <span>Live Demonstration</span>
                  </a>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* DETAILED INTERACTIVE MULTI-MODALS */}
      <ResumeModal isOpen={resumeOpen} onClose={() => setResumeOpen(false)} />
      <InstructionsModal isOpen={guideOpen} onClose={() => setGuideOpen(false)} />

    </div>
  );
}
