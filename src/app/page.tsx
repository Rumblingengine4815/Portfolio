"use client";

import { useEffect, useState } from "react";
import initialData from "../data/portfolio-data.json";
import GithubStats from "../components/GithubStats";
import AdminDrawer, { PortfolioData } from "../components/AdminDrawer";

export default function Home() {
  const [data, setData] = useState<PortfolioData>(initialData as PortfolioData);
  const [theme, setTheme] = useState("slate");
  const [isAdminOpen, setIsAdminOpen] = useState(false);

  // Load custom data from localStorage if exists
  useEffect(() => {
    const savedData = localStorage.getItem("portfolio_user_data");
    if (savedData) {
      try {
        setData(JSON.parse(savedData));
      } catch (e) {
        console.error("Failed to parse saved portfolio data", e);
      }
    }

    const savedTheme = localStorage.getItem("portfolio_user_theme");
    if (savedTheme) {
      setTheme(savedTheme);
      document.body.className = `theme-${savedTheme}`;
    }
  }, []);

  const handleDataUpdate = (newData: PortfolioData) => {
    setData(newData);
    localStorage.setItem("portfolio_user_data", JSON.stringify(newData));
  };

  const handleReset = () => {
    if (confirm("Are you sure you want to reset all data back to original defaults? This will erase local custom changes.")) {
      localStorage.removeItem("portfolio_user_data");
      setData(initialData as PortfolioData);
    }
  };

  const changeTheme = (newTheme: string) => {
    setTheme(newTheme);
    document.body.className = `theme-${newTheme}`;
    localStorage.setItem("portfolio_user_theme", newTheme);
  };

  return (
    <div className="min-h-screen flex flex-col bg-grid-pattern relative">
      {/* Navigation Header */}
      <header className="sticky top-0 z-45 bg-bg/90 backdrop-blur-md border-b border-border/40 custom-transition">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          {/* Logo */}
          <a href="#home" className="flex items-center gap-2 font-code font-bold text-white text-base hover:text-primary transition-colors">
            <span className="text-primary font-bold">{"//"}</span>
            {data.profile.name.split(" ")[0]}
          </a>

          {/* Navigation Links */}
          <nav className="hidden md:flex items-center gap-8 text-sm font-code">
            {[
              { label: "home", href: "#home" },
              { label: "projects", href: "#projects" },
              { label: "skills", href: "#skills" },
              { label: "about-me", href: "#about" },
              { label: "contacts", href: "#contacts" },
            ].map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-secondary hover:text-white transition-colors flex items-center gap-1"
              >
                <span className="text-primary">#</span>
                {link.label}
              </a>
            ))}
          </nav>

          {/* Toolbar Actions */}
          <div className="flex items-center gap-3">
            {/* Theme switcher */}
            <div className="flex bg-[#161920]/80 p-1.5 rounded border border-border/30 gap-1.5">
              {(["slate", "obsidian", "cyberpunk", "forest"] as const).map((t) => (
                <button
                  key={t}
                  onClick={() => changeTheme(t)}
                  title={`${t} theme`}
                  className={`w-4 h-4 rounded-full transition-all border ${
                    t === "slate"
                      ? "bg-[#282c34] border-slate-400"
                      : t === "obsidian"
                      ? "bg-[#0d1117] border-blue-500"
                      : t === "cyberpunk"
                      ? "bg-[#0c0f1d] border-pink-500"
                      : "bg-[#16201a] border-emerald-500"
                  } ${theme === t ? "scale-125 ring-1 ring-primary" : "opacity-60 hover:opacity-100"}`}
                />
              ))}
            </div>

            {/* Admin toggle button */}
            <button
              onClick={() => setIsAdminOpen(true)}
              className="px-3.5 py-1.5 border border-primary text-primary hover:bg-primary/10 rounded font-code text-xs transition-all hover:scale-105"
            >
              Edit Site
            </button>
          </div>
        </div>
      </header>

      {/* Main Content Sections */}
      <main className="flex-1 max-w-6xl w-full mx-auto px-6 py-16 space-y-32">
        
        {/* Hero Section */}
        <section id="home" className="grid grid-cols-1 md:grid-cols-12 gap-12 items-center pt-6 min-h-[50vh]">
          {/* Text Content */}
          <div className="md:col-span-7 space-y-6 animate-fade-in">
            {/* Status Tag */}
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-primary/10 border border-primary/30 text-primary text-xs font-code rounded-full">
              <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
              Open for opportunities
            </div>

            <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white font-code leading-tight tracking-tight break-words">
              {data.profile.name} <br />
              <span className="text-xl sm:text-2xl md:text-3xl text-primary pulse-glow block mt-2">{data.profile.title}</span>
            </h1>
            
            <p className="text-base sm:text-lg text-secondary leading-relaxed max-w-xl">
              {data.profile.bio}
            </p>
            
            <div className="pt-4 flex flex-wrap gap-4">
              <a
                href="#contacts"
                className="px-6 py-3 bg-primary text-white hover:bg-opacity-95 font-code text-sm font-bold transition-all shadow hover-glow hover:-translate-y-0.5"
              >
                Contact me!!
              </a>
              <a
                href="#projects"
                className="px-6 py-3 border border-border text-white hover:border-primary hover:bg-primary/5 font-code text-sm transition-all hover:-translate-y-0.5"
              >
                View projects {"-->"}
              </a>
            </div>
          </div>

          {/* Interactive Responsive Mockup Illustration */}
          <div className="md:col-span-5 flex flex-col items-center justify-center relative animate-fade-in" style={{ animationDelay: "200ms" }}>
            <div className="w-64 h-64 sm:w-80 sm:h-80 relative flex items-center justify-center">
              {/* Outer decorative borders matching EliasDevis grid style */}
              <div className="absolute inset-0 border border-border pointer-events-none" />
              <div className="absolute top-4 left-4 right-4 bottom-4 border border-dashed border-primary/30 pointer-events-none" />
              <div className="absolute -top-3 -right-3 w-6 h-6 border-t-2 border-r-2 border-primary" />
              <div className="absolute -bottom-3 -left-3 w-6 h-6 border-b-2 border-l-2 border-primary" />
              
              {/* Dots grid decoration */}
              <div className="absolute top-8 left-8 w-16 h-16 decor-dot opacity-40" />
              <div className="absolute bottom-8 right-8 w-16 h-16 decor-dot opacity-40" />

              {/* Developer Screen Mockup SVG */}
              <svg viewBox="0 0 200 200" className="w-48 h-48 sm:w-60 sm:h-60 relative z-10 drop-shadow-2xl">
                {/* Monitor frame */}
                <rect x="30" y="40" width="140" height="90" rx="6" fill="#1e1e24" stroke="var(--primary)" strokeWidth="3" />
                {/* Screen background */}
                <rect x="36" y="46" width="128" height="78" rx="3" fill="#111116" />
                {/* Stand */}
                <path d="M85,130 L115,130 L125,160 L75,160 Z" fill="none" stroke="var(--primary)" strokeWidth="3" />
                {/* Screen content code details */}
                <rect x="44" y="56" width="40" height="6" rx="2" fill="var(--primary)" opacity="0.8" />
                <rect x="44" y="68" width="80" height="4" rx="1" fill="var(--secondary)" opacity="0.6" />
                <rect x="44" y="78" width="60" height="4" rx="1" fill="var(--secondary)" opacity="0.6" />
                <rect x="44" y="88" width="90" height="4" rx="1" fill="var(--secondary)" opacity="0.4" />
                <circle cx="145" cy="58" r="4" fill="var(--primary)" />
                <path d="M125,95 L145,115 M145,95 L125,115" stroke="var(--primary)" strokeWidth="2.5" strokeLinecap="round" />
                {/* Snippets decoration */}
                <text x="10" y="30" fill="var(--primary)" className="font-code text-xs font-bold pulse-glow">&lt;AI/&gt;</text>
                <text x="145" y="180" fill="var(--secondary)" className="font-code text-[10px] font-bold">{"{ RAG }"}</text>
              </svg>

              <div className="absolute bottom-[-15px] left-1/2 transform -translate-x-1/2 bg-bg px-4 py-2 border border-border text-xs text-secondary font-code flex items-center gap-2 shrink-0">
                <span className="w-2.5 h-2.5 bg-primary rounded-full animate-ping" />
                Based in <span className="text-white font-bold">{data.profile.location}</span>
              </div>
            </div>
          </div>
        </section>

        {/* Quote Block */}
        <section className="flex flex-col items-center justify-center max-w-3xl mx-auto pt-6 animate-fade-in" style={{ animationDelay: "300ms" }}>
          <div className="w-full border border-border p-6 relative bg-card-bg/40 hover-glow custom-transition">
            {/* Quote marks */}
            <span className="absolute -top-4 left-6 bg-bg px-2 font-code text-3xl text-primary font-bold">"</span>
            <p className="text-base sm:text-lg text-white font-code text-center py-2">
              {data.profile.quote}
            </p>
            <span className="absolute -bottom-5 right-6 bg-bg px-2 font-code text-3xl text-primary font-bold">"</span>
          </div>
          <div className="self-end border-x border-b border-border p-3 mr-6 bg-bg text-sm font-code text-secondary">
            - {data.profile.quoteAuthor}
          </div>
        </section>

        {/* Projects Section */}
        <section id="projects" className="space-y-8 animate-fade-in" style={{ animationDelay: "400ms" }}>
          <div className="flex items-center justify-between">
            <h2 className="text-xl sm:text-2xl font-bold text-white font-code flex items-center gap-2 shrink-0">
              <span className="text-primary">#</span>projects
            </h2>
            <div className="h-[1px] bg-primary flex-1 mx-6 opacity-30" />
            <a href={`https://github.com/${data.contacts.github}`} target="_blank" className="text-sm font-code text-secondary hover:text-white transition-colors shrink-0">
              View all {"~~>"}
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {data.projects.map((project) => (
              <div key={project.id} className="border border-border flex flex-col bg-card-bg hover-glow custom-transition">
                {/* Tech tags header */}
                <div className="p-2.5 border-b border-border/70 text-xs font-code text-secondary bg-[#161920]/40 flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span key={tag} className="text-white/80">#{tag}</span>
                  ))}
                </div>

                {/* Body Content */}
                <div className="p-5 flex-1 space-y-4 flex flex-col justify-between">
                  <div className="space-y-2.5">
                    <h3 className="text-lg font-bold text-white font-code">{project.title}</h3>
                    <p className="text-sm text-secondary leading-relaxed">{project.description}</p>
                  </div>

                  <div className="space-y-4 pt-2">
                    {/* Live GitHub stats */}
                    {project.githubRepo && (
                      <div className="border-t border-border/20 pt-3">
                        <GithubStats repo={project.githubRepo} />
                      </div>
                    )}

                    {/* Action buttons */}
                    <div className="flex gap-3 text-xs font-code">
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="px-3.5 py-2 border border-primary text-primary hover:bg-primary/10 transition-all font-bold"
                        >
                          Live {"<~>"}
                        </a>
                      )}
                      {project.githubRepo ? (
                        <a
                          href={`https://github.com/${project.githubRepo}`}
                          target="_blank"
                          rel="noreferrer"
                          className="px-3.5 py-2 border border-border text-secondary hover:text-white hover:border-white transition-all"
                        >
                          Code {"[GitHub]"}
                        </a>
                      ) : (
                        <a
                          href={`https://github.com/${data.contacts.github}`}
                          target="_blank"
                          rel="noreferrer"
                          className="px-3.5 py-2 border border-border text-secondary hover:text-white hover:border-white transition-all"
                        >
                          Details {"[GitHub]"}
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Skills Section */}
        <section id="skills" className="space-y-8 animate-fade-in" style={{ animationDelay: "500ms" }}>
          <div className="flex items-center">
            <h2 className="text-xl sm:text-2xl font-bold text-white font-code flex items-center gap-2 shrink-0">
              <span className="text-primary">#</span>skills
            </h2>
            <div className="h-[1px] bg-primary flex-1 ml-6 opacity-30" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
            {/* Left side decoration */}
            <div className="md:col-span-4 hidden md:flex flex-col gap-6 relative">
              <div className="w-full aspect-square border border-border/50 relative flex items-center justify-center">
                <div className="absolute top-4 left-4 w-12 h-12 decor-dot opacity-40" />
                <div className="absolute bottom-4 right-4 w-12 h-12 decor-dot opacity-40" />
                <div className="w-16 h-16 border border-primary" />
                <div className="w-24 h-24 border border-dashed border-secondary/30 absolute" />
              </div>
            </div>

            {/* Right side skills grid */}
            <div className="md:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {Object.entries(data.skills).map(([category, items]) => (
                <div key={category} className="border border-border bg-card-bg">
                  <div className="px-3 py-1.5 border-b border-border text-xs font-code font-bold text-white bg-white/5">
                    {category}
                  </div>
                  <div className="p-3.5 text-sm font-code text-secondary flex flex-wrap gap-2">
                    {items.map((skill) => (
                      <span key={skill} className="px-2 py-1 bg-[#161920]/60 rounded border border-border/30 text-white/95 text-xs">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* About Me Section */}
        <section id="about" className="space-y-8 animate-fade-in" style={{ animationDelay: "600ms" }}>
          <div className="flex items-center">
            <h2 className="text-xl sm:text-2xl font-bold text-white font-code flex items-center gap-2 shrink-0">
              <span className="text-primary">#</span>about-me
            </h2>
            <div className="h-[1px] bg-primary flex-1 ml-6 opacity-30" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-12 items-center">
            <div className="md:col-span-7 space-y-4 text-secondary text-base leading-relaxed">
              {data.about.paragraphs.map((para, idx) => (
                <p key={idx}>{para}</p>
              ))}
            </div>
            {/* Decoration */}
            <div className="md:col-span-5 flex justify-center">
              <div className="w-48 h-48 border border-border relative flex items-center justify-center">
                <div className="absolute top-[-10px] right-[-10px] w-6 h-6 border-t-2 border-r-2 border-primary" />
                <div className="absolute bottom-[-10px] left-[-10px] w-6 h-6 border-b-2 border-l-2 border-primary" />
                <div className="w-32 h-32 decor-dot opacity-30" />
              </div>
            </div>
          </div>
        </section>

        {/* Contacts Section */}
        <section id="contacts" className="space-y-8 pb-12 animate-fade-in" style={{ animationDelay: "700ms" }}>
          <div className="flex items-center">
            <h2 className="text-xl sm:text-2xl font-bold text-white font-code flex items-center gap-2 shrink-0">
              <span className="text-primary">#</span>contacts
            </h2>
            <div className="h-[1px] bg-primary flex-1 ml-6 opacity-30" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
            <div className="md:col-span-7 space-y-4">
              <p className="text-base text-secondary leading-relaxed">
                I'm interested in freelance opportunities and internships. However, if you have other requests or questions, don't hesitate to contact me.
              </p>
            </div>

            {/* Contacts Info Box */}
            <div className="md:col-span-5">
              <div className="border border-border p-4 bg-card-bg space-y-3">
                <h3 className="text-xs font-code font-bold text-white uppercase tracking-wider">Message me</h3>
                <div className="space-y-2 text-xs font-code">
                  {data.contacts.discord && (
                    <div className="flex items-center gap-2 text-secondary">
                      <span className="text-primary">Discord:</span>
                      <span className="text-white select-all">{data.contacts.discord}</span>
                    </div>
                  )}
                  {data.contacts.email && (
                    <div className="flex items-center gap-2 text-secondary">
                      <span className="text-primary">Email:</span>
                      <a href={`mailto:${data.contacts.email}`} className="text-white hover:underline">
                        {data.contacts.email}
                      </a>
                    </div>
                  )}
                  {data.contacts.github && (
                    <div className="flex items-center gap-2 text-secondary">
                      <span className="text-primary">GitHub:</span>
                      <a href={`https://github.com/${data.contacts.github}`} target="_blank" rel="noreferrer" className="text-white hover:underline">
                        github.com/{data.contacts.github}
                      </a>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-border/30 bg-bg py-8">
        <div className="max-w-6xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-code text-secondary">
          <div className="flex items-center gap-4">
            <span>© {new Date().getFullYear()} {data.profile.name}</span>
            <span>{data.profile.location}</span>
          </div>
          <div>
            Built by Antigravity • Inspired by{" "}
            <a href="https://github.com/EliasDevis" target="_blank" rel="noreferrer" className="text-fg hover:text-white underline">
              EliasDevis
            </a>
          </div>
        </div>
      </footer>

      {/* Admin Visual Customizer Drawer */}
      <AdminDrawer
        isOpen={isAdminOpen}
        onClose={() => setIsAdminOpen(false)}
        data={data}
        onUpdate={handleDataUpdate}
        onReset={handleReset}
      />
    </div>
  );
}
