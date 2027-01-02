import { Briefcase } from 'lucide-react';
import PageHeader from '../components/ui/PageHeader';
import Card from '../components/ui/Card';
import Tag from '../components/ui/Tag';
import { focusRing } from '../components/ui/styles';

interface ExperienceItem {
  title: string;
  company: string;
  location: string;
  duration: string;
  responsibilities: string[];
  certificateUrl?: string;
}

const experiences: ExperienceItem[] = [
  {
    title: 'Frontend Developer Intern',
    company: 'aTitan, Inc.',
    location: 'Remote',
    duration: '2026 – Present',
    responsibilities: [
      'Rebuilding the company website (59 routes) in Next.js, TypeScript and Tailwind CSS, matching the Figma design at desktop (1512px) and mobile (390px)',
      'Built reusable, content-driven page sections with opt-in settings, so new pages reuse the same components without changing existing ones',
      'Implemented interactive UI such as hover-reveal cards, an animated connection diagram, an events gallery and linked press coverage, and served images from the company CDN',
      'Worked through GitHub pull requests with CTO code review, and ran automated audits for layout overflow, broken links and Figma height differences across six screen widths'
    ]
  },
  {
    title: 'Software Engineer Intern',
    company: 'Ideactra Technologies Pvt. Ltd',
    location: 'Remote',
    duration: 'July 2026 – August 2026',
    responsibilities: [
      'Developed full-stack features for IdeactraConnect using React.js on the frontend and FastAPI with Python and SQLAlchemy on the backend',
      'Built video uploads for dashboard posts and profile and cover photo uploads using Azure Blob Storage',
      'Built RESTful APIs, validation schemas and the Events and RSVP modules, and tested the APIs before rollout',
      'Worked in Git/GitHub feature branches with code review and merge conflict resolution to support smooth CI/CD deployments, and documented the implemented features'
    ]
  },
  {
    title: 'Machine Learning Intern',
    company: 'Skillbit Technologies',
    location: 'Remote',
    duration: 'April 2026 – June 2026',
    responsibilities: [
      'Built and deployed ML models including Iris Flower Classifier and Email Spam Detector using Python, scikit-learn, and Pandas under industry mentorship',
      'Gained hands-on experience in data preprocessing, feature engineering, model evaluation, and building Python-based data pipelines for classification tasks'
    ],
    certificateUrl: 'https://drive.google.com/file/d/1nl7SPKRUXeB2yMgDVXiaZUrjegGiiQPk/view?usp=drive_link'
  },
  {
    title: 'Full Stack Web Development Trainer',
    company: 'Angel Wallah',
    location: 'Mhow, India',
    duration: 'July 2024 – January 2025',
    responsibilities: [
      'Conducted comprehensive workshops on full stack web development, covering both frontend and backend technologies',
      'Designed and facilitated practical, real-world coding projects to reinforce student learning and application'
    ]
  }
];

export default function Experience() {
  return (
    <div className="min-h-screen bg-dark-bg pt-28 pb-20 px-4 md:px-8">
      <div className="max-w-5xl mx-auto">
        <PageHeader accent="Experience" subtitle="Professional work experience and contributions" />

        <div className="space-y-6 md:space-y-8">
          {experiences.map((experience) => (
            <Card as="article" key={`${experience.company}-${experience.title}`}>
              <div className="flex flex-col md:flex-row md:items-start gap-4 md:gap-6 mb-6 md:mb-8">
                <div className="flex h-12 w-12 md:h-14 md:w-14 flex-shrink-0 items-center justify-center rounded-xl border border-white/10">
                  <Briefcase aria-hidden="true" className="h-6 w-6 text-lime-neon" />
                </div>
                <div className="min-w-0">
                  <h2 className="text-xl md:text-3xl font-bold text-white mb-1">{experience.title}</h2>
                  <p className="text-base md:text-lg text-zinc-400">{experience.company} | {experience.location}</p>
                  <Tag className="mt-3">{experience.duration}</Tag>
                </div>
              </div>

              <h3 className="text-xs md:text-sm font-bold uppercase tracking-widest text-zinc-500 mb-4">Key Responsibilities</h3>
              <ul className="space-y-3">
                {experience.responsibilities.map((responsibility) => (
                  <li key={responsibility} className="flex items-start gap-3">
                    <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 flex-shrink-0 bg-lime-neon" />
                    <p className="text-sm md:text-base text-zinc-300 leading-relaxed">{responsibility}</p>
                  </li>
                ))}
              </ul>

              {experience.certificateUrl && (
                <a
                  href={experience.certificateUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`View Certificate: ${experience.title} (opens in new tab)`}
                  className={`mt-6 inline-flex w-full md:w-auto items-center justify-center rounded-full border border-white/20 px-6 py-3 text-xs font-bold uppercase tracking-widest text-white transition-colors hover:border-lime-neon hover:text-lime-neon ${focusRing}`}
                >
                  View Certificate
                </a>
              )}
            </Card>
          ))}
        </div>

        {/* Open to opportunities */}
        <Card className="mt-10 md:mt-12">
          <p className="text-sm md:text-base uppercase tracking-widest text-zinc-400 mb-2">Currently seeking</p>
          <p className="text-xl md:text-3xl font-black uppercase tracking-tighter text-lime-neon">
            Internship or Entry-Level Roles
          </p>
        </Card>
      </div>
    </div>
  );
}
