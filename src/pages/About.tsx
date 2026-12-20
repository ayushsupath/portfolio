import type { LucideIcon } from 'lucide-react';
import { Rocket, Zap, Star, Shield, Globe, Server } from 'lucide-react';
import PageHeader from '../components/ui/PageHeader';
import Card from '../components/ui/Card';

interface Highlight {
  icon: LucideIcon;
  title: string;
  description: string;
}

const highlights: Highlight[] = [
  {
    icon: Rocket,
    title: 'Innovation',
    description: 'Always exploring new technologies and pushing boundaries'
  },
  {
    icon: Zap,
    title: 'Performance',
    description: 'Building fast, scalable, and efficient applications'
  },
  {
    icon: Star,
    title: 'Quality',
    description: 'Delivering clean, maintainable, and robust code'
  },
  {
    icon: Shield,
    title: 'Security',
    description: 'Background in Cloud and Information Security'
  },
  {
    icon: Globe,
    title: 'Full Stack',
    description: 'End-to-end web development from frontend to backend'
  },
  {
    icon: Server,
    title: 'DevOps',
    description: 'AWS cloud deployment with Docker containerization'
  }
];

export default function About() {
  return (
    <div className="min-h-screen bg-dark-bg pt-28 pb-20 px-4 md:px-8">
      <div className="max-w-5xl mx-auto">
        <PageHeader
          title="About"
          accent="Me"
          subtitle="Get to know more about who I am and what drives me"
        />

        <Card className="mb-16 md:mb-24">
          <p className="text-base md:text-xl text-zinc-300 leading-relaxed">
            Full-Stack Software Engineer and MCA student specializing in building scalable, high-performance web applications. Experienced in turning complex product requirements into clean, production-ready code using React.js, Node.js, and modern cloud ecosystems. Passionate about leveraging AI-assisted development workflows to accelerate delivery and build intuitive digital experiences.
          </p>
        </Card>

        <h2 className="text-2xl md:text-4xl font-black tracking-tighter uppercase text-white mb-6 md:mb-10">
          What I Bring to the <span className="text-lime-neon">Table</span>
        </h2>
        <ul className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
          {highlights.map(({ icon: Icon, title, description }) => (
            <Card as="li" key={title}>
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl border border-white/10">
                <Icon aria-hidden="true" className="h-6 w-6 text-lime-neon" />
              </div>
              <h3 className="text-lg font-bold text-white mb-2">{title}</h3>
              <p className="text-sm text-zinc-400 leading-relaxed">{description}</p>
            </Card>
          ))}
        </ul>
      </div>
    </div>
  );
}
