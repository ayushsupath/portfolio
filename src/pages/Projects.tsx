import type { LucideIcon } from 'lucide-react';
import { Bot, Code, Globe } from 'lucide-react';
import { GITHUB_URL } from '../config/links';
import PageHeader from '../components/ui/PageHeader';
import Card from '../components/ui/Card';
import Tag from '../components/ui/Tag';
import { focusRing } from '../components/ui/styles';

interface Project {
  title: string;
  description: string;
  tech: string[];
  icon: LucideIcon;
  details: string[];
}

const projects: Project[] = [
  {
    title: 'Smart Resume Builder + AI Analyzer',
    description: 'A comprehensive resume builder with AI-powered features. Built using React.js, Node.js, Express.js, MySQL, and Groq AI (LLaMA 3.3). Deployed on Vercel and Render.',
    tech: ['React.js', 'Node.js', 'Express.js', 'MySQL', 'Groq AI'],
    icon: Bot,
    details: [
      'Integrated AI-powered Resume Improver, ATS Score Checker, and PDF Resume Analyzer.',
      'Supports JWT authentication and PDF download.',
      'Dark mode and fully responsive design for all devices.'
    ]
  },
  {
    title: 'CodeJamm - Java Learning Platform',
    description: 'An interactive platform for learning Java, featuring an in-browser compiler with timeout protection and a sandboxed execution environment. 100+ categorized Java programs.',
    tech: ['Java', 'Spring Boot 3.2', 'MySQL', 'Spring Data JPA/Hibernate'],
    icon: Code,
    details: [
      'Integrated an in-browser Java compiler using Java Compiler Service.',
      'RESTful APIs with 20+ endpoints.',
      'Live code editor using Monaco Editor (VS Code in browser).'
    ]
  },
  {
    title: 'Portfolio Website',
    description: 'A personal portfolio built using React.js and Vite, with automated deployment on Vercel. Features interactive 3D cartoon-style animations and a fully responsive layout.',
    tech: ['React.js', 'Vite', 'Vercel', 'Tailwind CSS'],
    icon: Globe,
    details: [
      'Interactive 3D cartoon-style animations',
      'Fully responsive layout for all devices',
      'Includes direct integration with GitHub, LinkedIn, and Vercel link.'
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
          {projects.map(({ title, description, tech, icon: Icon, details }) => (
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
