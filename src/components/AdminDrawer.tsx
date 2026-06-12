"use client";

import { useState, useEffect } from "react";

export interface Profile {
  name: string;
  title: string;
  location: string;
  bio: string;
  avatar: string;
  quote: string;
  quoteAuthor: string;
}

export interface Contacts {
  email: string;
  discord: string;
  github: string;
  linkedin: string;
  twitter: string;
}

export interface About {
  paragraphs: string[];
}

export interface Project {
  id: string;
  title: string;
  description: string;
  tags: string[];
  githubRepo: string;
  liveUrl: string;
  isFeatured: boolean;
}

export interface Skills {
  [key: string]: string[];
}

export interface PortfolioData {
  profile: Profile;
  contacts: Contacts;
  about: About;
  skills: Skills;
  projects: Project[];
}

interface AdminDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  data: PortfolioData;
  onUpdate: (newData: PortfolioData) => void;
  onReset: () => void;
}

export default function AdminDrawer({ isOpen, onClose, data, onUpdate, onReset }: AdminDrawerProps) {
  const [activeTab, setActiveTab] = useState<"profile" | "about" | "skills" | "projects" | "contacts">("profile");

  const [localData, setLocalData] = useState<PortfolioData>(data);

  useEffect(() => {
    setLocalData(data);
  }, [data]);

  if (!isOpen) return null;

  const handleProfileChange = (key: keyof Profile, value: string) => {
    const updated = { ...localData, profile: { ...localData.profile, [key]: value } };
    setLocalData(updated);
    onUpdate(updated);
  };

  const handleContactChange = (key: keyof Contacts, value: string) => {
    const updated = { ...localData, contacts: { ...localData.contacts, [key]: value } };
    setLocalData(updated);
    onUpdate(updated);
  };

  const handleParagraphChange = (index: number, value: string) => {
    const newParagraphs = [...localData.about.paragraphs];
    newParagraphs[index] = value;
    const updated = { ...localData, about: { ...localData.about, paragraphs: newParagraphs } };
    setLocalData(updated);
    onUpdate(updated);
  };

  const handleAddParagraph = () => {
    const updated = { ...localData, about: { ...localData.about, paragraphs: [...localData.about.paragraphs, "New bio paragraph..."] } };
    setLocalData(updated);
    onUpdate(updated);
  };

  const handleRemoveParagraph = (index: number) => {
    const newParagraphs = localData.about.paragraphs.filter((_, i) => i !== index);
    const updated = { ...localData, about: { ...localData.about, paragraphs: newParagraphs } };
    setLocalData(updated);
    onUpdate(updated);
  };

  const handleSkillChange = (category: string, value: string) => {
    const updated = {
      ...localData,
      skills: {
        ...localData.skills,
        [category]: value.split(",").map((s) => s.trim()).filter(Boolean),
      },
    };
    setLocalData(updated);
    onUpdate(updated);
  };

  const handleAddSkillCategory = () => {
    const name = prompt("Enter new skill category name (e.g. Frameworks):");
    if (!name) return;
    const updated = {
      ...localData,
      skills: {
        ...localData.skills,
        [name]: [],
      },
    };
    setLocalData(updated);
    onUpdate(updated);
  };

  const handleRemoveSkillCategory = (category: string) => {
    const newSkills = { ...localData.skills };
    delete newSkills[category];
    const updated = { ...localData, skills: newSkills };
    setLocalData(updated);
    onUpdate(updated);
  };

  const handleProjectChange = (index: number, key: keyof Project, value: any) => {
    const newProjects = [...localData.projects];
    newProjects[index] = { ...newProjects[index], [key]: value };
    const updated = { ...localData, projects: newProjects };
    setLocalData(updated);
    onUpdate(updated);
  };

  const handleAddProject = () => {
    const newProject: Project = {
      id: Date.now().toString(),
      title: "New Project",
      description: "Short project description.",
      tags: ["HTML", "CSS"],
      githubRepo: "",
      liveUrl: "",
      isFeatured: true,
    };
    const updated = { ...localData, projects: [...localData.projects, newProject] };
    setLocalData(updated);
    onUpdate(updated);
  };

  const handleRemoveProject = (index: number) => {
    const newProjects = localData.projects.filter((_, i) => i !== index);
    const updated = { ...localData, projects: newProjects };
    setLocalData(updated);
    onUpdate(updated);
  };

  const handleExport = () => {
    const dataStr = JSON.stringify(localData, null, 2);
    const blob = new Blob([dataStr], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "portfolio-data.json";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="fixed inset-y-0 right-0 w-full sm:w-[500px] z-50 bg-[#1e222b] border-l border-primary shadow-2xl flex flex-col font-sans">
      {/* Header */}
      <div className="p-4 border-b border-secondary flex justify-between items-center">
        <div>
          <h2 className="text-lg font-bold text-white font-code">Visual Admin Drawer</h2>
          <p className="text-xs text-secondary">Modify details live & export configuration</p>
        </div>
        <button
          onClick={onClose}
          className="text-white hover:text-primary border border-secondary hover:border-primary px-3 py-1 font-code text-xs rounded transition-all"
        >
          Close [x]
        </button>
      </div>

      {/* Tabs */}
      <div className="flex bg-[#161920] text-xs font-code overflow-x-auto">
        {(["profile", "about", "skills", "projects", "contacts"] as const).map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-4 py-3 capitalize border-b-2 border-transparent transition-all shrink-0 ${
              activeTab === tab ? "border-primary text-primary bg-[#1e222b]" : "text-fg hover:text-white"
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Content Form */}
      <div className="flex-1 overflow-y-auto p-5 space-y-4">
        {activeTab === "profile" && (
          <div className="space-y-4">
            <div>
              <label className="block text-xs font-code text-primary mb-1">Name</label>
              <input
                type="text"
                value={localData.profile.name}
                onChange={(e) => handleProfileChange("name", e.target.value)}
                className="w-full bg-[#161920] border border-secondary rounded p-2 text-white text-sm focus:border-primary outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-code text-primary mb-1">Title</label>
              <input
                type="text"
                value={localData.profile.title}
                onChange={(e) => handleProfileChange("title", e.target.value)}
                className="w-full bg-[#161920] border border-secondary rounded p-2 text-white text-sm focus:border-primary outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-code text-primary mb-1">Location</label>
              <input
                type="text"
                value={localData.profile.location}
                onChange={(e) => handleProfileChange("location", e.target.value)}
                className="w-full bg-[#161920] border border-secondary rounded p-2 text-white text-sm focus:border-primary outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-code text-primary mb-1">Bio Text</label>
              <textarea
                value={localData.profile.bio}
                rows={3}
                onChange={(e) => handleProfileChange("bio", e.target.value)}
                className="w-full bg-[#161920] border border-secondary rounded p-2 text-white text-sm focus:border-primary outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-code text-primary mb-1">Quote</label>
              <input
                type="text"
                value={localData.profile.quote}
                onChange={(e) => handleProfileChange("quote", e.target.value)}
                className="w-full bg-[#161920] border border-secondary rounded p-2 text-white text-sm focus:border-primary outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-code text-primary mb-1">Quote Author</label>
              <input
                type="text"
                value={localData.profile.quoteAuthor}
                onChange={(e) => handleProfileChange("quoteAuthor", e.target.value)}
                className="w-full bg-[#161920] border border-secondary rounded p-2 text-white text-sm focus:border-primary outline-none"
              />
            </div>
          </div>
        )}

        {activeTab === "about" && (
          <div className="space-y-4">
            <h3 className="text-sm font-code text-white">Bio Paragraphs</h3>
            {localData.about.paragraphs.map((p, index) => (
              <div key={index} className="space-y-1 p-3 bg-[#161920] rounded border border-secondary">
                <div className="flex justify-between items-center mb-1">
                  <span className="text-xs font-code text-secondary">Paragraph {index + 1}</span>
                  <button
                    onClick={() => handleRemoveParagraph(index)}
                    className="text-red-400 hover:text-red-500 text-xs font-code"
                  >
                    Remove
                  </button>
                </div>
                <textarea
                  value={p}
                  rows={4}
                  onChange={(e) => handleParagraphChange(index, e.target.value)}
                  className="w-full bg-[#1e222b] border border-secondary rounded p-2 text-white text-sm focus:border-primary outline-none"
                />
              </div>
            ))}
            <button
              onClick={handleAddParagraph}
              className="w-full border border-dashed border-primary text-primary hover:bg-[#c778dd0c] font-code py-2 rounded text-xs transition-all"
            >
              + Add Paragraph
            </button>
          </div>
        )}

        {activeTab === "skills" && (
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <h3 className="text-sm font-code text-white">Skills Catalog</h3>
              <button
                onClick={handleAddSkillCategory}
                className="text-primary hover:text-white text-xs font-code"
              >
                + Add Category
              </button>
            </div>
            {Object.keys(localData.skills).map((cat) => (
              <div key={cat} className="p-3 bg-[#161920] rounded border border-secondary space-y-2">
                <div className="flex justify-between items-center">
                  <span className="text-xs font-code text-primary font-bold">{cat}</span>
                  <button
                    onClick={() => handleRemoveSkillCategory(cat)}
                    className="text-red-400 hover:text-red-500 text-xs font-code"
                  >
                    Remove Category
                  </button>
                </div>
                <div>
                  <label className="block text-[10px] text-secondary mb-1">Skills (comma-separated)</label>
                  <input
                    type="text"
                    value={localData.skills[cat].join(", ")}
                    onChange={(e) => handleSkillChange(cat, e.target.value)}
                    className="w-full bg-[#1e222b] border border-secondary rounded p-2 text-white text-sm focus:border-primary outline-none"
                  />
                </div>
              </div>
            ))}
          </div>
        )}

        {activeTab === "projects" && (
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <h3 className="text-sm font-code text-white">Projects Directory</h3>
              <button
                onClick={handleAddProject}
                className="text-primary hover:text-white text-xs font-code"
              >
                + Add Project
              </button>
            </div>
            {localData.projects.map((proj, idx) => (
              <div key={proj.id} className="p-3 bg-[#161920] rounded border border-secondary space-y-3">
                <div className="flex justify-between items-center border-b border-secondary pb-1.5">
                  <span className="text-xs font-code text-primary">Project {idx + 1}</span>
                  <button
                    onClick={() => handleRemoveProject(idx)}
                    className="text-red-400 hover:text-red-500 text-[10px] font-code"
                  >
                    Delete Project
                  </button>
                </div>
                <div>
                  <label className="block text-[10px] text-secondary mb-0.5">Title</label>
                  <input
                    type="text"
                    value={proj.title}
                    onChange={(e) => handleProjectChange(idx, "title", e.target.value)}
                    className="w-full bg-[#1e222b] border border-secondary rounded p-1.5 text-white text-sm focus:border-primary outline-none"
                  />
                </div>
                <div>
                  <label className="block text-[10px] text-secondary mb-0.5">Description</label>
                  <textarea
                    value={proj.description}
                    rows={2}
                    onChange={(e) => handleProjectChange(idx, "description", e.target.value)}
                    className="w-full bg-[#1e222b] border border-secondary rounded p-1.5 text-white text-sm focus:border-primary outline-none"
                  />
                </div>
                <div>
                  <label className="block text-[10px] text-secondary mb-0.5">Tags (comma-separated)</label>
                  <input
                    type="text"
                    value={proj.tags.join(", ")}
                    onChange={(e) => handleProjectChange(idx, "tags", e.target.value.split(",").map((t: string) => t.trim()).filter(Boolean))}
                    className="w-full bg-[#1e222b] border border-secondary rounded p-1.5 text-white text-sm focus:border-primary outline-none"
                  />
                </div>
                <div>
                  <label className="block text-[10px] text-secondary mb-0.5">Github Repo (owner/repo)</label>
                  <input
                    type="text"
                    value={proj.githubRepo}
                    placeholder="e.g. EliasDevis/datolite"
                    onChange={(e) => handleProjectChange(idx, "githubRepo", e.target.value)}
                    className="w-full bg-[#1e222b] border border-secondary rounded p-1.5 text-white text-sm focus:border-primary outline-none"
                  />
                </div>
                <div>
                  <label className="block text-[10px] text-secondary mb-0.5">Live Demo URL</label>
                  <input
                    type="text"
                    value={proj.liveUrl}
                    onChange={(e) => handleProjectChange(idx, "liveUrl", e.target.value)}
                    className="w-full bg-[#1e222b] border border-secondary rounded p-1.5 text-white text-sm focus:border-primary outline-none"
                  />
                </div>
              </div>
            ))}
          </div>
        )}

        {activeTab === "contacts" && (
          <div className="space-y-4">
            <div>
              <label className="block text-xs font-code text-primary mb-1">Email</label>
              <input
                type="email"
                value={localData.contacts.email}
                onChange={(e) => handleContactChange("email", e.target.value)}
                className="w-full bg-[#161920] border border-secondary rounded p-2 text-white text-sm focus:border-primary outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-code text-primary mb-1">Discord</label>
              <input
                type="text"
                value={localData.contacts.discord}
                onChange={(e) => handleContactChange("discord", e.target.value)}
                className="w-full bg-[#161920] border border-secondary rounded p-2 text-white text-sm focus:border-primary outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-code text-primary mb-1">GitHub Username</label>
              <input
                type="text"
                value={localData.contacts.github}
                onChange={(e) => handleContactChange("github", e.target.value)}
                className="w-full bg-[#161920] border border-secondary rounded p-2 text-white text-sm focus:border-primary outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-code text-primary mb-1">LinkedIn URL</label>
              <input
                type="text"
                value={localData.contacts.linkedin}
                onChange={(e) => handleContactChange("linkedin", e.target.value)}
                className="w-full bg-[#161920] border border-secondary rounded p-2 text-white text-sm focus:border-primary outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-code text-primary mb-1">Twitter URL</label>
              <input
                type="text"
                value={localData.contacts.twitter}
                onChange={(e) => handleContactChange("twitter", e.target.value)}
                className="w-full bg-[#161920] border border-secondary rounded p-2 text-white text-sm focus:border-primary outline-none"
              />
            </div>
          </div>
        )}
      </div>

      {/* Footer / Export */}
      <div className="p-4 border-t border-secondary bg-[#161920] flex flex-col gap-2.5">
        <button
          onClick={handleExport}
          className="w-full bg-primary hover:bg-opacity-90 text-white font-code py-2.5 rounded text-sm font-bold shadow hover-glow transition-all"
        >
          Download portfolio-data.json
        </button>
        <button
          onClick={onReset}
          className="w-full border border-red-500/50 text-red-400 hover:bg-red-500/10 font-code py-2 rounded text-xs transition-all"
        >
          Reset to JSON Defaults
        </button>
      </div>
    </div>
  );
}
