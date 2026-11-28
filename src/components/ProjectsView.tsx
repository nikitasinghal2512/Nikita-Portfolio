"use client";

import React, { useState } from "react";
import {
  Sparkles,
  Bot,
  FileText,
  Globe,
  ExternalLink,
  ArrowRight,
  CheckCircle2,
  Cpu,
  Layers,
  FlaskConical,
  BookOpen,
  Code2,
  Mail,
  Printer,
  Compass,
} from "lucide-react";
import Button from "@/components/ui/Button";
import { TabId } from "./Navbar";

const GitHubIcon = ({ className = "w-4 h-4" }: { className?: string }) => (
  <svg className={`fill-current ${className}`} viewBox="0 0 24 24" aria-hidden="true">
    <path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
    />
  </svg>
);

export interface ProjectsViewProps {
  onNavigate?: (tab: TabId) => void;
  onOpenCV?: (tab?: "resume" | "cover-letter") => void;
}

type ProjectCategory = "all" | "ai" | "academic" | "opensource";

interface ProjectItem {
  id: string;
  categoryType: "ai" | "academic" | "opensource";
  badge: string;
  badgeColor: string;
  title: string;
  category: string;
  tagline: string;
  description: string;
  highlights: string[];
  technologies: string[];
  icon: React.ReactNode;
  actions: {
    label: string;
    icon?: React.ReactNode;
    variant: "primary" | "secondary";
    onClick?: () => void;
    href?: string;
  }[];
}

export default function ProjectsView({ onNavigate, onOpenCV }: ProjectsViewProps) {
  const [selectedFilter, setSelectedFilter] = useState<ProjectCategory>("all");

  // Function to open Botpress chatbot
  const handleOpenBotpress = () => {
    if (typeof window !== "undefined") {
      if (window.botpress?.open) {
        window.botpress.open();
      } else if (window.botpress?.toggle) {
        window.botpress.toggle();
      } else {
        // Fallback: search for botpress launcher in DOM
        const launcher =
          document.querySelector("#bp-web-widget-container") ||
          document.querySelector(".bpw-widget-btn") ||
          document.querySelector("iframe[title*='chat' i]");
        if (launcher && (launcher as HTMLElement).click) {
          (launcher as HTMLElement).click();
        }
      }
    }
  };

  const projects: ProjectItem[] = [
    {
      id: "antigravity-platform",
      categoryType: "ai",
      badge: "Google Anti-Gravity AI",
      badgeColor: "bg-[var(--gold-hover)]/15 text-[var(--gold-hover)] border-[var(--gold-border)]",
      title: "Anti-Gravity AI Portfolio Project",
      category: "Autonomous AI Engineering & Scientific Architecture",
      tagline: "Autonomous agentic software engineering and scientific computing platform",
      description:
        "Engineered using Google Anti-Gravity advanced agentic coding to create a bespoke, high-performance academic digital ecosystem for biotechnology. Implements real-time HTML5 2D cytology physics simulations, automated GitHub Actions CI/CD deployment pipelines, dynamic dual-theme lighting models, and fully responsive editorial typography.",
      highlights: [
        "Architected with Google Anti-Gravity autonomous agentic reasoning and precision code synthesis",
        "Interactive microscopic canvas simulating cellular motility, fluid dynamics, and fluorescent tagging",
        "Automated continuous integration and zero-downtime deployment workflows targeting GitHub Pages and Vercel",
        "Strict adherence to modern web standards, accessibility, and subpath asset resolution",
      ],
      technologies: [
        "Google Anti-Gravity",
        "Next.js 16 (App Router)",
        "TypeScript",
        "Tailwind CSS",
        "HTML5 Canvas 2D",
        "GitHub Actions",
      ],
      icon: <Sparkles className="w-5 h-5 text-[var(--gold-hover)]" />,
      actions: [
        {
          label: "View Repository",
          icon: <GitHubIcon className="w-3.5 h-3.5" />,
          variant: "primary",
          href: "https://github.com/nikitasinghal2512/Nikita-Portfolio",
        },
        {
          label: "About Architecture",
          icon: <Compass className="w-3.5 h-3.5" />,
          variant: "secondary",
          onClick: () => onNavigate?.("about"),
        },
      ],
    },
    {
      id: "nova-chatbot",
      categoryType: "ai",
      badge: "24/7 AI Assistant",
      badgeColor: "bg-purple-500/15 text-purple-400 border-purple-500/30",
      title: "Personal AI Chatbot — Nova",
      category: "Conversational AI & Academic Knowledge Retrieval",
      tagline: "Intelligent conversational assistant for biotechnology coursework and academic inquiry",
      description:
        "Designed and integrated 'Nova', an autonomous neural conversational agent powered by Botpress Cloud and custom embedded webchat scripts. Nova provides interactive 24/7 guidance to visitors regarding Nikita's academic coursework at JECRC University, wet-lab competencies, ongoing projects, research ambitions, and contact channels.",
      highlights: [
        "Custom-trained conversational intelligence for biotechnology curriculum and laboratory inquiries",
        "Embedded Botpress Cloud webchat integration with dynamic dual-theme synchronization (Dark & Light modes)",
        "Instant contextual responses on cellular biology, genetics, microbiology, and technical proficiencies",
        "Lightweight asynchronous injection with zero impact on initial webpage load times",
      ],
      technologies: [
        "Botpress Cloud",
        "Natural Language Processing",
        "Neural Webchat",
        "Dynamic Theme Sync",
        "JavaScript Embed API",
      ],
      icon: <Bot className="w-5 h-5 text-purple-400" />,
      actions: [
        {
          label: "Launch Nova Chatbot",
          icon: <Bot className="w-3.5 h-3.5" />,
          variant: "primary",
          onClick: handleOpenBotpress,
        },
        {
          label: "Get in Touch",
          icon: <Mail className="w-3.5 h-3.5" />,
          variant: "secondary",
          onClick: () => onNavigate?.("contact"),
        },
      ],
    },
    {
      id: "resume-cover-letter",
      categoryType: "academic",
      badge: "Interactive Suite",
      badgeColor: "bg-emerald-500/15 text-emerald-400 border-emerald-500/30",
      title: "Academic Resume & Research Cover Letter Suite",
      category: "Academic Documentation & Career Systems",
      tagline: "Interactive dual-tab document viewer with print-to-PDF formatting and raw export",
      description:
        "A publication-grade interactive documentation suite built into the portfolio. Houses Nikita's comprehensive Academic Resume / Curriculum Vitae and formal Research Cover Letter tailored for undergraduate traineeships and laboratory assistantships in life sciences. Features dedicated print CSS for razor-sharp physical documents and raw text copy/download tools.",
      highlights: [
        "Dual-tab interface for instantaneous switching between Academic CV and Formal Cover Letter",
        "Dedicated @media print styling engine for one-click Save as PDF without visual clutter or banners",
        "Integrated Clipboard API for quick plain-text copying and instant .txt document download",
        "Accredited details covering JECRC University coursework, experimental assays, and bioinformatics",
      ],
      technologies: [
        "Print CSS Architecture",
        "Clipboard API",
        "Blob Download Engine",
        "Framer Motion",
        "Tailwind CSS",
      ],
      icon: <FileText className="w-5 h-5 text-emerald-400" />,
      actions: [
        {
          label: "Open Academic Resume",
          icon: <FileText className="w-3.5 h-3.5" />,
          variant: "primary",
          onClick: () => onOpenCV?.("resume"),
        },
        {
          label: "Read Cover Letter",
          icon: <Mail className="w-3.5 h-3.5" />,
          variant: "secondary",
          onClick: () => onOpenCV?.("cover-letter"),
        },
      ],
    },
    {
      id: "portfolio-website",
      categoryType: "academic",
      badge: "Living Laboratory SPA",
      badgeColor: "bg-blue-500/15 text-blue-400 border-blue-500/30",
      title: "Biotechnology Portfolio Website",
      category: "Web Architecture & Scientific Visualization",
      tagline: "High-performance single page web application with living microscopic canvas",
      description:
        "The official web presence of Nikita Singhal, designed to reflect scientific elegance, biological inquiry, and academic discipline. Built with Next.js App Router, Tailwind CSS, and Framer Motion, it features an interactive microscopic biological background, multi-perspective interactive views, and an accessible dual-theme design system.",
      highlights: [
        "Living laboratory aesthetic blending modern editorial typography with biological science",
        "Fluid single-page navigation across Home, About, Interests, Education, Projects, Skills, and Contact",
        "Theme engine with Dark Mode (deep cellular canvas) and Light Mode (brightfield microscopy)",
        "Zero layout shifts, sub-second route transitions, and responsive mobile optimization",
      ],
      technologies: [
        "Next.js 16",
        "React 19",
        "Framer Motion",
        "Tailwind CSS",
        "HTML5 Canvas",
        "Lucide Icons",
      ],
      icon: <Globe className="w-5 h-5 text-blue-400" />,
      actions: [
        {
          label: "Explore Skills View",
          icon: <Layers className="w-3.5 h-3.5" />,
          variant: "primary",
          onClick: () => onNavigate?.("skills"),
        },
        {
          label: "View Education",
          icon: <BookOpen className="w-3.5 h-3.5" />,
          variant: "secondary",
          onClick: () => onNavigate?.("education"),
        },
      ],
    },
    {
      id: "github-profile",
      categoryType: "opensource",
      badge: "Open Source & Git",
      badgeColor: "bg-amber-500/15 text-amber-400 border-amber-500/30",
      title: "GitHub Profile & Open-Source Presence",
      category: "Open-Source Software & Version Control",
      tagline: "Public developer profile hosting code repositories and scientific automation",
      description:
        "The central hub for Nikita's open-source projects, laboratory code snippets, automation workflows, and computational biology experiments. Connects public repositories to continuous integration pipelines and demonstrates active commitment to version control, reproducibility, and collaborative development.",
      highlights: [
        "Public repository hosting full source code of the Nikita-Portfolio ecosystem",
        "GitHub Actions CI/CD workflows for automated validation, static site generation, and Pages deployment",
        "Clean commit hygiene, semantic versioning, and structured documentation",
        "Central launchpad for upcoming bioinformatics scripts and computational biology tools",
      ],
      technologies: [
        "Git",
        "GitHub",
        "GitHub Actions",
        "CI/CD Pipelines",
        "Markdown & Documentation",
      ],
      icon: <GitHubIcon className="w-5 h-5 text-amber-400" />,
      actions: [
        {
          label: "Visit GitHub Profile",
          icon: <GitHubIcon className="w-3.5 h-3.5" />,
          variant: "primary",
          href: "https://github.com/nikitasinghal2512",
        },
        {
          label: "Nikita-Portfolio Repo",
          icon: <ExternalLink className="w-3.5 h-3.5" />,
          variant: "secondary",
          href: "https://github.com/nikitasinghal2512/Nikita-Portfolio",
        },
      ],
    },
  ];

  const filteredProjects =
    selectedFilter === "all"
      ? projects
      : projects.filter((p) => p.categoryType === selectedFilter);

  return (
    <div className="relative h-full overflow-y-auto px-6 sm:px-12 lg:px-16 py-8 md:py-12 select-text bg-[var(--bg-canvas)]">
      <div className="relative z-10 max-w-6xl mx-auto space-y-10">
        
        {/* Section Header */}
        <header className="border-b border-[var(--border-subtle)] pb-6 flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[var(--gold-hover)]" />
              <span className="text-xs font-sans tracking-wider uppercase text-[var(--gold-hover)] font-medium">
                Research & Technical Portfolio
              </span>
            </div>
            <h1 className="font-editorial text-4xl sm:text-5xl lg:text-6xl font-normal text-[var(--text-primary)] tracking-tight">
              Projects & Applied Work
            </h1>
          </div>
          <p className="text-xs sm:text-sm font-sans text-[var(--text-secondary)] font-normal max-w-md">
            A curated showcase of artificial intelligence integrations, open-source repositories, interactive academic suites, and ongoing biotechnology research.
          </p>
        </header>

        {/* Filter Tabs */}
        <div className="flex flex-wrap items-center gap-2 border-b border-[var(--border-subtle)] pb-4">
          <button
            onClick={() => setSelectedFilter("all")}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-sans font-medium transition-all duration-200 cursor-pointer ${
              selectedFilter === "all"
                ? "bg-[var(--gold-hover)]/20 text-[var(--gold-hover)] border border-[var(--gold-border)] shadow-xs"
                : "text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-surface)] border border-transparent"
            }`}
          >
            All Projects ({projects.length})
          </button>
          <button
            onClick={() => setSelectedFilter("ai")}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-sans font-medium transition-all duration-200 cursor-pointer ${
              selectedFilter === "ai"
                ? "bg-purple-500/20 text-purple-400 border border-purple-500/40 shadow-xs"
                : "text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-surface)] border border-transparent"
            }`}
          >
            AI & Smart Systems (2)
          </button>
          <button
            onClick={() => setSelectedFilter("academic")}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-sans font-medium transition-all duration-200 cursor-pointer ${
              selectedFilter === "academic"
                ? "bg-blue-500/20 text-blue-400 border border-blue-500/40 shadow-xs"
                : "text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-surface)] border border-transparent"
            }`}
          >
            Academic & Web (2)
          </button>
          <button
            onClick={() => setSelectedFilter("opensource")}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-sans font-medium transition-all duration-200 cursor-pointer ${
              selectedFilter === "opensource"
                ? "bg-amber-500/20 text-amber-400 border border-amber-500/40 shadow-xs"
                : "text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-surface)] border border-transparent"
            }`}
          >
            Open Source (1)
          </button>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8">
          {filteredProjects.map((project) => (
            <article
              key={project.id}
              className="flex flex-col justify-between p-6 sm:p-8 rounded-2xl bg-[var(--bg-surface)]/85 backdrop-blur-md border border-[var(--border-subtle)] hover:border-[var(--gold-border)] transition-all duration-300 shadow-sm hover:shadow-md group"
            >
              {/* Top Meta */}
              <div>
                <div className="flex items-center justify-between gap-3 mb-4">
                  <div className="flex items-center gap-2.5">
                    <div className="w-10 h-10 rounded-xl bg-[var(--bg-subtle)] border border-[var(--border-subtle)] flex items-center justify-center shrink-0">
                      {project.icon}
                    </div>
                    <div>
                      <span className="text-[11px] font-mono tracking-wider uppercase text-[var(--text-muted)] block">
                        {project.category}
                      </span>
                      <h2 className="text-xl sm:text-2xl font-editorial font-normal text-[var(--text-primary)] group-hover:text-[var(--gold-hover)] transition-colors">
                        {project.title}
                      </h2>
                    </div>
                  </div>

                  <span
                    className={`inline-flex items-center px-2.5 py-1 rounded-full text-[10px] font-mono tracking-wide border shrink-0 ${project.badgeColor}`}
                  >
                    {project.badge}
                  </span>
                </div>

                {/* Subtitle / Tagline */}
                <p className="text-xs font-medium text-[var(--gold-hover)] mb-3">
                  {project.tagline}
                </p>

                {/* Editorial Description */}
                <p className="text-xs sm:text-sm font-sans text-[var(--text-secondary)] leading-relaxed mb-5">
                  {project.description}
                </p>

                {/* Key Highlights */}
                <div className="space-y-2 mb-6">
                  <h3 className="text-[11px] font-mono uppercase tracking-wider text-[var(--text-muted)] font-semibold">
                    Core Capabilities:
                  </h3>
                  <ul className="space-y-1.5 text-xs text-[var(--text-secondary)]">
                    {project.highlights.map((item, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[var(--gold-hover)] shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Technologies */}
                <div className="flex flex-wrap gap-1.5 mb-6">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="px-2 py-0.5 text-[10px] font-mono rounded-md bg-[var(--bg-subtle)] text-[var(--text-muted)] border border-[var(--border-subtle)]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="pt-4 border-t border-[var(--border-subtle)] flex flex-wrap items-center gap-3">
                {project.actions.map((action, aIdx) => {
                  if (action.href) {
                    return (
                      <a
                        key={aIdx}
                        href={action.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`inline-flex items-center justify-center font-sans font-medium transition-all duration-200 cursor-pointer text-xs px-3.5 py-1.5 rounded-lg gap-1.5 ${
                          action.variant === "primary"
                            ? "bg-[var(--gold-hover)] text-[#020408] hover:brightness-110 shadow-sm"
                            : "bg-[var(--bg-subtle)] text-[var(--text-primary)] border border-[var(--border-default)] hover:border-[var(--gold-hover)] hover:text-[var(--gold-hover)]"
                        }`}
                      >
                        {action.icon}
                        <span>{action.label}</span>
                      </a>
                    );
                  }

                  return (
                    <Button
                      key={aIdx}
                      variant={action.variant}
                      size="sm"
                      onClick={action.onClick}
                      icon={action.icon}
                      iconPosition="left"
                      className="text-xs"
                    >
                      {action.label}
                    </Button>
                  );
                })}
              </div>
            </article>
          ))}
        </div>

        {/* Laboratory Curriculum & Experimental Work Notice */}
        <div className="p-6 sm:p-8 rounded-2xl bg-[var(--bg-surface)]/60 backdrop-blur-md border border-[var(--border-subtle)] flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-[var(--gold-hover)]/10 border border-[var(--gold-border)] flex items-center justify-center text-[var(--gold-hover)] shrink-0">
              <FlaskConical className="w-6 h-6" />
            </div>
            <div>
              <h3 className="font-editorial text-lg sm:text-xl font-normal text-[var(--text-primary)]">
                Undergraduate Wet-Lab Research & Protocols
              </h3>
              <p className="text-xs sm:text-sm text-[var(--text-secondary)] mt-0.5 max-w-xl">
                Experimental laboratory protocols (including DNA extraction, bacterial culture assays, and spectrophotometric quantification) are actively documented in tandem with semester coursework at JECRC University.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            {onNavigate && (
              <Button
                variant="secondary"
                size="sm"
                onClick={() => onNavigate("education")}
                icon={<BookOpen className="w-3.5 h-3.5" />}
                iconPosition="left"
                className="text-xs"
              >
                View Academic Coursework
              </Button>
            )}
            {onOpenCV && (
              <Button
                variant="primary"
                size="sm"
                onClick={() => onOpenCV("resume")}
                icon={<FileText className="w-3.5 h-3.5" />}
                iconPosition="left"
                className="text-xs"
              >
                Academic Resume / CV
              </Button>
            )}
          </div>
        </div>

      </div>
    </div>
  );
}