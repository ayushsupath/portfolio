import type { LucideIcon } from 'lucide-react';
import { Bot, Building2, Code, Github, Globe, Users } from 'lucide-react';
import { GITHUB_URL } from '../config/links';
import PageHeader from '../components/ui/PageHeader';
import Card from '../components/ui/Card';
import Tag from '../components/ui/Tag';
import { ctaOutline, focusRing } from '../components/ui/styles';

interface Project {
  title: string;
  description: string;
  tech: string[];
  icon: LucideIcon;
  details: string[];
  repoUrl?: string;
}

const projects: Project[] = [
  {
    title: 'aTitan Website (Frontend)',
    description: 'Responsive company website built from the Figma design, with content-driven blocks and per-page settings kept opt-in.',
    tech: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Figma', 'GitHub'],
    icon: Building2,
    details: [
      'Reusable section components for hero, cards, galleries, FAQs and product pages, shared across the site.',
      'Matches the Figma design at desktop (1512px) and mobile (390px).',
      'Interactive UI including hover-reveal cards, an animated connection diagram and an events gallery.'
    ]
  },
  {
    title: 'IdeactraConnect',
    description: 'A full-stack social platform with an Events module for viewing, creating and RSVPing to events.',
    tech: ['React.js', 'FastAPI', 'Python', 'SQLAlchemy', 'Azure Blob Storage', 'REST API'],
    icon: Users,
    details: [
      'Backend with FastAPI, Pydantic validation schemas and SQLAlchemy models.',
      'Responsive React.js frontend with client-side routing.',
      'Video, profile photo and cover photo uploads using Azure Blob Storage.'
    ]
  },
  {
    title: 'Smart Resume Builder + AI Analyzer',
    description: 'A comprehensive resume builder with AI-powered features. Built using React.js, Node.js, Express.js, MySQL, and Groq AI (LLaMA 3.3). Deployed on Vercel and Render.',
    tech: ['React.js', 'Node.js', 'Express.js', 'MySQL', 'Groq AI'],
    icon: Bot,
    details: [
      'Integrated AI-powered Resume Improver, ATS Score Checker, and PDF Resume Analyzer.',
      'Supports JWT authentication and PDF download.',
      'Dark mode and fully responsive design for all devices.'
    ],
    repoUrl: `${GITHUB_URL}/smart-resume-builder`
  },
  {
    title: 'CodeJamm - Java Learning Platform',
    description: 'An interactive platform for learning Java, featuring an in-browser compiler with timeout protection and sandboxed execution, and 100+ categorized Java programs.',
    tech: ['Java', 'Spring Boot 3.2', 'MySQL', 'Spring Data JPA/Hibernate', 'Maven', 'HTML/CSS/JavaScript'],
    icon: Code,
    details: [
      'Integrated an in-browser Java compiler using Java Compiler Service.',
      'RESTful APIs with 20+ endpoints.',
      'Live code editor using Monaco Editor (VS Code in browser).'
    ],
    repoUrl: `${GITHUB_URL}/codejamm`
  },
  {
    title: 'Portfolio Website',
    description: 'A personal portfolio built using React.js and Vite, with automated deployment on Vercel. Features a rotating 3D cube, live GitHub and LeetCode stats, and a fully responsive layout.',
    tech: ['React.js', 'Vite', 'Vercel', 'Tailwind CSS'],
    icon: Globe,
    details: [
      'Rotating 3D cube hero built with CSS',
      'Fully responsive layout for all devices',
      'Live GitHub and LeetCode stats, plus a contact form'
    ]
  }
];

export default function Projects() {
  return (
    <div className="min-h-screen bg-dark-bg pt-28 pb-20 px-4 md:px-8">
      <div className="max-w-6xl mx-auto">
        <PageHeader
          title="Featured"
          accent="Projects"
          subtitle="A selection of projects I've built and contributed to"
        />

        <div className="space-y-6 md:space-y-8">
          {projects.map(({ title, description, tech, icon: Icon, details, repoUrl }) => (
            <Card as="article" key={title}>
              <div className="flex flex-col md:flex-row md:items-start gap-4 md:gap-6 mb-6">
                <div className="flex h-12 w-12 md:h-14 md:w-14 flex-shrink-0 items-center justify-center rounded-xl border border-white/10">
                  <Icon aria-hidden="true" className="h-6 w-6 text-lime-neon" />
                </div>
                <div className="min-w-0">
                  <h2 className="text-xl md:text-3xl font-bold text-white mb-2">{title}</h2>
                  <p className="text-sm md:text-lg text-zinc-300 leading-relaxed">{description}</p>
                </div>
              </div>

              <ul className="grid grid-cols-1 md:grid-cols-3 gap-3 mb-6">
                {details.map((detail) => (
                  <li key={detail} className="flex items-start gap-3 rounded-xl border border-white/10 p-3 md:p-4">
                    <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 flex-shrink-0 bg-lime-neon" />
                    <p className="text-sm text-zinc-300">{detail}</p>
                  </li>
                ))}
              </ul>

              <ul aria-label="Tech stack" className="flex flex-wrap gap-2">
                {tech.map((item) => (
                  <li key={item} className="max-w-full">
                    <Tag>{item}</Tag>
                  </li>
                ))}
              </ul>

              {repoUrl && (
                <a
                  href={repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`View Code: ${title} (opens in new tab)`}
                  className={`mt-6 inline-flex w-full md:w-auto items-center justify-center gap-2 rounded-full px-6 py-3 text-xs font-bold uppercase tracking-widest ${ctaOutline} ${focusRing}`}
                >
                  <Github aria-hidden="true" className="h-4 w-4" />
                  <span>View Code</span>
                </a>
              )}
            </Card>
          ))}
        </div>

        <div className="mt-12 flex">
          <a
            href={GITHUB_URL}
            target="_blank"
            rel="noopener noreferrer"
            className={`inline-flex w-full md:w-auto items-center justify-center rounded-full bg-lime-neon px-8 py-4 text-sm font-bold uppercase tracking-widest text-black transition-transform hover:scale-105 ${focusRing}`}
          >
            More projects
          </a>
        </div>
      </div>
    </div>
  );
}
