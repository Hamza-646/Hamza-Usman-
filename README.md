# Premium Developer Portfolio Engine 🚀

A highly customizable, visually pristine, and fully responsive developer portfolio built in **React** + **Vite**, styled with **Tailwind CSS**, energized with smooth physics animations using **motion/react**, and ready for free hosting on **GitHub Pages**.

---

## 🎨 Visual Identity & Key Features

- **Pristine Responsive Design**: Desktop-first layout precision combined with absolute mobile-native touch targets.
- **Custom Light/Dark Mode Toggle**: Persistent custom modes leveraging browser `localStorage` integration.
- **Fluid Typewriting Carousel**: Customizable typing cycles and key pauses in the Hero section display.
- **Sleek Project Filtering Panels**: Sorting mechanics that instantly filter and group projects securely.
- **Interactive Cover Showcase**: Cover mockups, expandable drawer descriptions, and instant target links.
- **Integrated CV / Resume Showcase**: Full-sized inline CV modal with formatted print overrides (click `Print CV` to save a beautiful PDF!) and automatic Markdown format downloads.
- **Validated Contact Form**: Form structure that mimics secure REST logging with real-time feedback.
- **Full Deploy Instructions Model**: A built-in terminal-themed modal detailing deployment, making it perfect as a portfolio bootstrap template!

---

## ⚡ Fast Schema Customization (`/src/portfolioData.ts`)

The entire website is designed to be easily customized. To adapt the portfolio to your personal info, **you only need to edit one single config file**. 

Open `/src/portfolioData.ts` and modify these keys:

```ts
export const portfolioData = {
  personal: {
    name: "Alex Morgan",
    titles: [
      "Senior Full-Stack Developer",
      "UI/UX Enthusiast",
      "Open Source Contributor"
    ],
    intro: "Your eye-catching intro quote here...",
    aboutBio: "Long biography details...",
    photoUrl: "https://your-portrait-cdn.com/avatar.jpg",
    resumeUrl: "#", // Add your resume file link
    email: "your.email@website.com",
    location: "New York, NY",
    githubUrl: "https://github.com/your-username",
    linkedinUrl: "https://linkedin.com/in/your-username"
  },
  
  skillCategories: [
    {
      title: "Frontend Engineering",
      skills: [
        { name: "React / Next.js", level: 95, iconName: "Code2" }, // Icon matches Lucide name
        ...
      ]
    }
  ],

  projects: [
    {
      id: "pro-1",
      title: "My SaaS Project",
      description: "Brief visual description...",
      longDescription: "Detailed description shown upon clicking...",
      category: "Web App", // Choose from "Web App", "Mobile", "AI/Data Science", "Design/Other"
      techStack: ["React", "TypeScript", "Tailwind"],
      imageUrl: "https://images.unsplash.com/... cover photo ...",
      githubUrl: "https://github.com/...",
      liveUrl: "https://..."
    }
  ],

  experience: [ ... ],
  education: [ ... ]
};
```

*Note: All icon names (`iconName` values) map dynamically to **lucide-react** icons. Choose from common ones like `Code2`, `Shield`, `Palette`, `Sparkles`, `Server`, `Workflow`, `Database`, `Layers`, `Cpu`, `GitBranch`, `Cloud`, `Terminal`, `Globe`.*

---

## 🛠️ Local Development & Scripts

### 1. Boot up the local server inside AI Studio
To audit changes, click the dev server preview tab. Internally, the environment triggers:
```bash
# Start local environment at http://localhost:3000
npm run dev
```

### 2. Standard Scripts available:
- `npm run dev` — Boots the responsive compiler.
- `npm run build` — Compiles production distribution static bundle into `dist/`.
- `npm run lint` — Validates file syntax markers.

---

## 📂 Project Organization Structure
```text
/
├── .env.example              # Template environment configurations
├── index.html                # SPA HTML entrance shell
├── metadata.json             # AI Studio capabilities configuration
├── package.json              # Main package configuration
├── README.md                 # Project visual and deployment documentation
├── tsconfig.json             # TypeScript rules definition
├── vite.config.ts            # Vite compiler alignment
└── src/
    ├── main.tsx              # React mounting root
    ├── App.tsx               # Master router, states, and responsive layout
    ├── index.css             # Tailwind layers, web fonts, and micro-styles
    ├── portfolioData.ts      # SINGLE source-of-truth configuration file
    └── components/
        ├── IconRenderer.tsx  # Dynamic Lucide icon lookup component
        ├── TypingHeading.tsx # Automated Typing effect text carousel
        ├── ThemeToggle.tsx   # LocalStorage persistent sun/moon slider
        ├── ResumeModal.tsx   # Premium printable CV showcase modal
        └── InstructionsModal.tsx # Terminal-style deployment docs overlay
```

---

## 🌍 Publishing to GitHub Pages (Under 2 Minutes!)

GitHub Pages compiles and hosts static web assets for free. Here are the exact steps to publish your brand new portfolio:

### Step 1: Add a homepage link to your `package.json`
Open `/package.json`, and insert a top-level `"homepage"` attribute, substituting your own GitHub credentials:
```json
"homepage": "https://<your-github-username>.github.io/<your-repository-name>",
```

### Step 2: Set up your base path inside `vite.config.ts`
Vite needs to know how to resolve asset paths if you're hosting on a subfolder. Add the `base` key matching your repository name:
```ts
export default defineConfig(() => {
  return {
    base: "/<your-repository-name>/", // Leave as "/" if using custom domain
    plugins: [react(), tailwindcss()],
    ...
  }
});
```

### Step 3: Install the deploy script helper
Execute the command in your workspace shell to write the deployment automation library:
```bash
npm install gh-pages --save-dev
```

### Step 4: Configure the automatic deploy scripts
In your `/package.json`, insert these two automated lines under `"scripts"`:
```json
"scripts": {
  ...
  "predeploy": "npm run build",
  "deploy": "gh-pages -d dist"
}
```

### Step 5: Publish live!
Execute the command in your shell. It will compile your code into production assets and push them directly to a `gh-pages` deployment branch:
```bash
npm run deploy
```

Within a few seconds, your premium developer portfolio is live at your homepage URL! Recruiters can view it, filter your work, download your simulated markdown stats, and print out clean matching A4 PDF sheets.
