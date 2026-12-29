interface Props {
  label: string;
  icon: string;
  level: "Principiante" | "Intermedio" | "Avanzado";
}

export const coreStack = ["Astro", "React", "TypeScript"];

export const techTools: Props[] = [
  { label: "Git", icon: "simple-icons:git", level: "Intermedio" },
  { label: "GitHub", icon: "simple-icons:github", level: "Intermedio" },
  { label: "Pnpm", icon: "simple-icons:pnpm", level: "Intermedio" },
  { label: "Vite", icon: "simple-icons:vite", level: "Intermedio" },
  {
    label: "GitHub Actions",
    icon: "simple-icons:githubactions",
    level: "Intermedio",
  },
  { label: "Vercel", icon: "simple-icons:vercel", level: "Intermedio" },
  { label: "Railway", icon: "simple-icons:railway", level: "Principiante" },
  { label: "Docker", icon: "simple-icons:docker", level: "Principiante" },
];

export const techFrontend: Props[] = [
  { label: "HTML5", icon: "simple-icons:html5", level: "Avanzado" },
  { label: "CSS3", icon: "simple-icons:css", level: "Avanzado" },
  { label: "JavaScript", icon: "simple-icons:javascript", level: "Intermedio" },
  { label: "TypeScript", icon: "simple-icons:typescript", level: "Avanzado" },
  {
    label: "TailwindCSS",
    icon: "simple-icons:tailwindcss",
    level: "Intermedio",
  },
  { label: "Astro", icon: "simple-icons:astro", level: "Intermedio" },
  { label: "React", icon: "simple-icons:react", level: "Intermedio" },
  { label: "Zod", icon: "simple-icons:zod", level: "Intermedio" },
];

export const techBackend: Props[] = [
  { label: "Node.js", icon: "simple-icons:nodedotjs", level: "Intermedio" },
  { label: "Express", icon: "simple-icons:express", level: "Intermedio" },
  { label: "Sequelize", icon: "simple-icons:sequelize", level: "Principiante" },
];

export const techDatabase: Props[] = [
  {
    label: "PostgreSQL",
    icon: "simple-icons:postgresql",
    level: "Principiante",
  },
  { label: "SQLite", icon: "simple-icons:sqlite", level: "Intermedio" },
];

export const techQuality: Props[] = [
  { label: "ESLint", icon: "simple-icons:eslint", level: "Intermedio" },
  { label: "Prettier", icon: "simple-icons:prettier", level: "Intermedio" },
  { label: "Vitest", icon: "simple-icons:vitest", level: "Intermedio" },
  {
    label: "Testing Library",
    icon: "simple-icons:testinglibrary",
    level: "Intermedio",
  },
  {
    label: "Playwright",
    icon: "simple-icons:playwright",
    level: "Principiante",
  },
];

export const techIA: Props[] = [
  { label: "Antigravity", icon: "lucide:bot", level: "Intermedio" },
  { label: "OpenCode", icon: "simple-icons:opencode", level: "Intermedio" },
  { label: "Warp Terminal", icon: "simple-icons:warp", level: "Intermedio" },
];
