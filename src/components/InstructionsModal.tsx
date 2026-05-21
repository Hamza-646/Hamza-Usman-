import { motion, AnimatePresence } from "motion/react";
import { X, Terminal, HelpCircle, Code2, Copy, Check, ExternalLink } from "lucide-react";
import { useState } from "react";

interface InstructionsModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function InstructionsModal({ isOpen, onClose }: InstructionsModalProps) {
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);

  const handleCopy = (text: string, index: number) => {
    navigator.clipboard.writeText(text);
    setCopiedIndex(index);
    setTimeout(() => setCopiedIndex(null), 1500);
  };

  const steps = [
    {
      title: "1. Customize Your Personal Profile Data",
      desc: "Open the file `/src/portfolioData.ts` in your layout folder. Replace Alex Morgan's values with your own biography details, socials, job descriptions, list of technical skills, and projects.",
      code: `// src/portfolioData.ts
export const portfolioData = {
  personal: {
    name: "Your Name Here",
    titles: ["Software Developer", "Product Architect"],
    location: "New York, NY",
    email: "your.name@website.com"
  }
};`
    },
    {
      title: "2. Prepare Your package.json configuration",
      desc: "Add your GitHub Pages homepage URL to your `package.json` coordinates. Let's also include deploy scripts.",
      code: `{
  "name": "my-portfolio",
  "homepage": "https://username.github.io/repository-name",
  "scripts": {
    "predeploy": "npm run build",
    "deploy": "gh-pages -d dist"
  }
}`
    },
    {
      title: "3. Double-check your vite.config.ts base configuration",
      desc: "Ensure you add the `base` property in `vite.config.ts` matching your repository path so assets load properly.",
      code: `export default defineConfig({
  base: "/repository-name/", // Leave as "/" if using custom domain
  plugins: [react(), tailwindcss()],
});`
    },
    {
      title: "4. Deploy to GitHub Pages",
      desc: "Install the dynamic deployment package, compile your code, and deploy directly with npm commands. GitHub pages will automatically handle the host!",
      code: `# Install deployment assistant
npm install gh-pages --save-dev

# Compile the code & publish
npm run deploy`
    }
  ];

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-940/75 backdrop-blur-md overflow-y-auto">
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 15 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 15 }}
            transition={{ type: "spring", duration: 0.4 }}
            className="relative w-full max-w-2xl bg-slate-900 border border-slate-800 text-slate-100 rounded-2xl shadow-2xl overflow-hidden max-h-[90vh] flex flex-col"
          >
            {/* Modal Header */}
            <div className="flex items-center justify-between p-4 bg-slate-950 border-b border-slate-800">
              <div className="flex items-center gap-2">
                <Terminal className="text-sky-400" size={18} />
                <h3 className="font-display font-bold text-slate-100">
                  GitHub Pages Deployment & Setup Guide
                </h3>
              </div>
              <button
                onClick={onClose}
                className="p-1.5 rounded-lg text-slate-400 hover:bg-slate-800 hover:text-slate-100 transition-colors cursor-pointer"
                aria-label="Close documentation panel"
              >
                <X size={18} />
              </button>
            </div>

            {/* Content Details */}
            <div className="overflow-y-auto flex-1 p-6 space-y-6">
              <div className="bg-sky-500/10 border border-sky-500/20 rounded-xl p-4 flex gap-3 text-sm text-sky-200 leading-relaxed">
                <HelpCircle size={28} className="shrink-0 text-sky-400" />
                <div>
                  <h4 className="font-semibold text-sky-300 font-display">Fast Portfolio Sync!</h4>
                  <p className="mt-1 text-slate-300">
                    This single-page React portfolio reads completely from one schema. You can run it seamlessly on your server, customize values in real-time, and host your final distribution on GitHub's free pages service.
                  </p>
                </div>
              </div>

              <div className="space-y-6">
                {steps.map((step, idx) => (
                  <div key={idx} className="space-y-2">
                    <h4 className="font-display font-bold text-slate-200 text-sm flex items-center gap-2">
                      <span className="flex items-center justify-center w-5 h-5 rounded-md bg-slate-800 text-xs text-sky-400 border border-slate-700 font-semibold font-mono">
                        {idx + 1}
                      </span>
                      {step.title}
                    </h4>
                    <p className="text-xs text-slate-400 leading-relaxed pl-7">
                      {step.desc}
                    </p>
                    <div className="relative pl-7 group">
                      <pre className="p-3.5 rounded-xl bg-slate-950 text-sky-400/90 font-mono text-xs overflow-x-auto border border-slate-800 leading-relaxed">
                        {step.code}
                      </pre>
                      <button
                        onClick={() => handleCopy(step.code, idx)}
                        className="absolute right-3.5 top-3.5 p-1.5 rounded-lg bg-slate-800 text-slate-400 hover:text-slate-200 transition-colors opacity-0 group-hover:opacity-100 focus:opacity-100 cursor-pointer"
                        title="Copy to Clipboard"
                      >
                        {copiedIndex === idx ? (
                          <Check size={14} className="text-emerald-400" />
                        ) : (
                          <Copy size={14} />
                        )}
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Modal Footer */}
            <div className="p-4 bg-slate-950 border-t border-slate-800 flex items-center justify-between leading-none">
              <span className="text-xs text-slate-500 font-mono">
                Engine version 1.0.0
              </span>
              <a
                href="https://pages.github.com"
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-1 text-xs text-sky-400 hover:text-sky-300 transition-colors"
              >
                <span>Official Pages docs</span>
                <ExternalLink size={11} />
              </a>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
