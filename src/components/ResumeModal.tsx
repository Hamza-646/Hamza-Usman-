import { motion, AnimatePresence } from "motion/react";
import { X, Mail, Phone, MapPin, Printer, Download, Briefcase, GraduationCap, Award, FileText } from "lucide-react";
import { portfolioData } from "../portfolioData";

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function ResumeModal({ isOpen, onClose }: ResumeModalProps) {
  const { personal, experience, education, skillCategories } = portfolioData;

  const handlePrint = () => {
    window.print();
  };

  const handleDownloadText = () => {
    // Generates a perfectly formatted Markdown CV for plain-text download
    const cvLines = [
      `# ${personal.name}`,
      `${personal.titles[0]} | ${personal.location}`,
      `Email: ${personal.email} | Phone: ${personal.phone || "N/A"}\n`,
      `## Professional Summary`,
      `${personal.aboutBio}\n`,
      `## Work Experience`,
      experience.map(exp => (
        `### ${exp.role} - ${exp.company}\n${exp.period} | ${exp.location} | ${exp.type}\n` +
        exp.description.map(bullet => `- ${bullet}`).join("\n")
      )).join("\n\n"),
      `\n## Education`,
      education.map(edu => (
        `### ${edu.degree}\n${edu.institution} | ${edu.period}${edu.grade ? ` | GPA: ${edu.grade}` : ""}\n${edu.description}`
      )).join("\n\n"),
      `\n## Key Skills`,
      skillCategories.map(cat => (
        `**${cat.title}**: ${cat.skills.map(s => `${s.name} (${s.level}%)`).join(", ")}`
      )).join("\n")
    ];

    const blob = new Blob([cvLines.join("\n")], { type: "text/markdown;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `${personal.name.replace(/\s+/g, "_")}_Resume.md`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-md overflow-y-auto">
          {/* Print specific CSS rule inside modal to print ONLY the container */}
          <style dangerouslySetInnerHTML={{ __html: `
            @media print {
              body * {
                visibility: hidden;
              }
              #printable-cv, #printable-cv * {
                visibility: visible;
              }
              #printable-cv {
                position: absolute;
                left: 0;
                top: 0;
                width: 100%;
                background: white !important;
                color: black !important;
                box-shadow: none !important;
                padding: 0 !important;
              }
              .no-print {
                display: none !important;
              }
            }
          `}} />

          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 15 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 15 }}
            transition={{ type: "spring", duration: 0.4 }}
            className="relative w-full max-w-4xl bg-white dark:bg-slate-900 rounded-2xl shadow-2xl overflow-hidden max-h-[90vh] flex flex-col"
          >
            {/* Header / Navbar */}
            <div className="no-print flex items-center justify-between p-4 border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900">
              <div className="flex items-center gap-2">
                <FileText className="text-sky-600 dark:text-sky-400" size={22} />
                <h3 className="font-display font-bold text-slate-800 dark:text-slate-100">
                  Interactive CV Showcase
                </h3>
              </div>
              <div className="flex items-center gap-2">
                <button
                  onClick={handlePrint}
                  className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-sky-50 dark:bg-sky-950/40 text-sky-600 dark:text-sky-400 hover:bg-sky-100 dark:hover:bg-sky-950/80 font-medium text-sm transition-colors cursor-pointer"
                  title="Print Resume"
                >
                  <Printer size={15} />
                  <span>Print CV</span>
                </button>
                <button
                  onClick={handleDownloadText}
                  className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700 font-medium text-sm transition-colors cursor-pointer"
                  title="Download Markdown CV"
                >
                  <Download size={15} />
                  <span>Markdown Download</span>
                </button>
                <button
                  onClick={onClose}
                  className="p-1.5 rounded-lg text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-slate-600 dark:hover:text-slate-300 transition-colors cursor-pointer"
                  aria-label="Close CV showcase"
                >
                  <X size={20} />
                </button>
              </div>
            </div>

            {/* Resume Content Container (Printable) */}
            <div className="overflow-y-auto flex-1 p-6 md:p-10 bg-white" id="printable-cv">
              <div className="max-w-3xl mx-auto text-slate-800">
                {/* Visual Accent */}
                <div className="h-2 w-full bg-gradient-to-r from-sky-500 to-indigo-600 rounded-full mb-8 no-print" />

                {/* Personal Header */}
                <div className="border-b border-slate-200 pb-6 mb-8 text-center sm:text-left">
                  <h1 className="font-display text-3xl md:text-4xl font-extrabold tracking-tight text-slate-950">
                    {personal.name}
                  </h1>
                  <p className="text-sky-600 font-medium text-lg mt-1 font-display">
                    {personal.titles[0]}
                  </p>
                  
                  {/* Info badges */}
                  <div className="flex flex-wrap items-center justify-center sm:justify-start gap-y-2 gap-x-6 mt-4 text-xs font-mono text-slate-600">
                    <span className="flex items-center gap-1.5">
                      <Mail size={13} className="text-slate-400" />
                      {personal.email}
                    </span>
                    {personal.phone && (
                      <span className="flex items-center gap-1.5">
                        <Phone size={13} className="text-slate-400" />
                        {personal.phone}
                      </span>
                    )}
                    <span className="flex items-center gap-1.5">
                      <MapPin size={13} className="text-slate-400" />
                      {personal.location}
                    </span>
                  </div>
                </div>

                {/* Grid Summary */}
                <div className="space-y-8">
                  {/* Summary */}
                  <div>
                    <h2 className="text-sm font-mono tracking-wider uppercase text-slate-400 mb-2 border-b border-slate-100 pb-1">
                      Professional Summary
                    </h2>
                    <p className="text-slate-700 leading-relaxed text-sm">
                      {personal.aboutBio}
                    </p>
                  </div>

                  {/* Employment */}
                  <div>
                    <h2 className="text-sm font-mono tracking-wider uppercase text-slate-400 mb-4 border-b border-slate-100 pb-1">
                      Professional Experience
                    </h2>
                    <div className="space-y-6">
                      {experience.map((exp) => (
                        <div key={exp.id} className="group">
                          <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
                            <h3 className="font-bold text-slate-900 text-sm">
                              {exp.role} <span className="font-normal text-slate-500">at</span> {exp.company}
                            </h3>
                            <span className="text-xs font-mono text-slate-500">{exp.period}</span>
                          </div>
                          <div className="flex items-center gap-3 text-xs mt-0.5 mb-2 text-slate-500">
                            <span className="px-1.5 py-0.5 rounded bg-slate-100 text-slate-600 font-medium">
                              {exp.type}
                            </span>
                            <span className="flex items-center gap-1">
                              <MapPin size={10} />
                              {exp.location}
                            </span>
                          </div>
                          <ul className="list-disc list-outside pl-4 space-y-1 text-slate-600 text-xs">
                            {exp.description.map((bullet, i) => (
                              <li key={i} className="leading-relaxed">
                                {bullet}
                              </li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Core Skills section */}
                  <div>
                    <h2 className="text-sm font-mono tracking-wider uppercase text-slate-400 mb-4 border-b border-slate-100 pb-1">
                      Technical Competencies
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      {skillCategories.map((cat, i) => (
                        <div key={i} className="bg-slate-50 p-3.5 rounded-xl">
                          <h4 className="font-bold text-xs text-slate-800 uppercase tracking-wide mb-2">
                            {cat.title}
                          </h4>
                          <div className="flex flex-wrap gap-1.5">
                            {cat.skills.map((skill, skIndex) => (
                              <span
                                key={skIndex}
                                className="px-2 py-1 text-[10px] font-medium bg-white border border-slate-200 rounded text-slate-700"
                              >
                                {skill.name}
                              </span>
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Education */}
                  <div>
                    <h2 className="text-sm font-mono tracking-wider uppercase text-slate-400 mb-4 border-b border-slate-100 pb-1">
                      Education & Academics
                    </h2>
                    <div className="space-y-4">
                      {education.map((edu) => (
                        <div key={edu.id}>
                          <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
                            <h3 className="font-bold text-slate-900 text-sm">{edu.degree}</h3>
                            <span className="text-xs font-mono text-slate-500">{edu.period}</span>
                          </div>
                          <p className="text-sky-700 font-medium text-xs mt-0.5">
                            {edu.institution} {edu.grade && `• Grade: ${edu.grade}`}
                          </p>
                          <p className="text-slate-600 text-xs mt-1 leading-relaxed">
                            {edu.description}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Visual footer details */}
            <div className="no-print p-4 bg-slate-50 dark:bg-slate-850 text-center border-t border-slate-200 dark:border-slate-800">
              <p className="text-xs text-slate-500 dark:text-slate-400 font-mono">
                💡 TIP: Click <strong>"Print CV"</strong> and choose "Save as PDF" to save a beautifully compiled CV.
              </p>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
