import { Award, ExternalLink, Flame } from 'lucide-react';
import PageHeader from '../components/ui/PageHeader';
import Card from '../components/ui/Card';
import { ctaOutline, focusRing } from '../components/ui/styles';
import { LEETCODE_URL } from '../config/links';

interface Certification {
  name: string;
  issuer: string;
  date?: string;
  link: string;
}

const certifications: Certification[] = [
  { name: 'Software Engineer Intern', issuer: 'HackerRank', date: 'June 2026', link: 'https://drive.google.com/file/d/1ayivPbNbJxV_bo8SQhkd7QEnjW7BdT92/view?usp=sharing' },
  { name: 'Python (Basic)', issuer: 'HackerRank', link: 'https://drive.google.com/file/d/1RaYSyBTIeghVlacefpG5sCRAPSPU9mNw/view?usp=sharing' },
  { name: 'Advance Java with DSA', issuer: 'Coding Shuttle', link: 'https://drive.google.com/file/d/1e7qRLZ4tXDh8IFKVuspvZRfK1bnAF0TX/view?usp=sharing' },
  { name: 'Networking Essentials', issuer: 'Cisco', link: 'https://drive.google.com/file/d/1NcMZ7dovI3WqG7sdgSuRe2Ue7KCPaoP_/view?usp=sharing' },
  { name: 'Cyber Forensic', issuer: 'Great Learning', link: 'https://drive.google.com/file/d/1nkyMPxSVkYEnLutKB9jYl9V28sAN81rj/view?usp=sharing' },
  { name: 'Advent of Cyber 2022', issuer: 'Try Hack Me', link: 'https://drive.google.com/file/d/1UzOV5PR55MWHH6PsW4dsXx92xLv-6BMI/view?usp=sharing' }
];

export default function Certifications() {
  return (
    <div className="min-h-screen bg-dark-bg pt-28 pb-20 px-4 md:px-8">
      <div className="max-w-5xl mx-auto">
        <PageHeader accent="Certifications" subtitle="Professional certifications and achievements" />

        <ul className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
          {certifications.map((cert) => (
            <Card as="li" key={cert.name} className="flex flex-col">
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl border border-white/10">
                <Award aria-hidden="true" className="h-6 w-6 text-lime-neon" />
              </div>
              <h2 className="text-lg md:text-xl font-bold text-white mb-1">{cert.name}</h2>
              <p className="text-sm md:text-base text-zinc-400">
                {cert.issuer}
                {cert.date && ` | ${cert.date}`}
              </p>
              <a
                href={cert.link}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`View Certificate: ${cert.name} (opens in new tab)`}
                className={`mt-6 inline-flex w-full md:w-auto md:self-start items-center justify-center gap-2 rounded-full px-6 py-3 text-xs font-bold uppercase tracking-widest ${ctaOutline} ${focusRing}`}
              >
                <span>View Certificate</span>
                <ExternalLink aria-hidden="true" className="h-4 w-4" />
              </a>
            </Card>
          ))}
        </ul>

        <h2 className="text-2xl md:text-4xl font-black tracking-tighter uppercase text-white mt-16 md:mt-24 mb-6 md:mb-10">
          Achieve<span className="text-lime-neon">ments</span>
        </h2>
        <Card className="flex flex-col md:flex-row md:items-center gap-4 md:gap-6">
          <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-xl border border-white/10">
            <Flame aria-hidden="true" className="h-6 w-6 text-lime-neon" />
          </div>
          <div className="min-w-0 md:flex-1">
            <h3 className="text-lg md:text-xl font-bold text-white mb-1">100+ Day LeetCode Streak</h3>
            <p className="text-sm md:text-base text-zinc-400">Python, Data Structures and Algorithms</p>
          </div>
          <a
            href={LEETCODE_URL}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="View LeetCode Profile (opens in new tab)"
            className={`inline-flex w-full md:w-auto items-center justify-center gap-2 rounded-full px-6 py-3 text-xs font-bold uppercase tracking-widest ${ctaOutline} ${focusRing}`}
          >
            <span>View Profile</span>
            <ExternalLink aria-hidden="true" className="h-4 w-4" />
          </a>
        </Card>
      </div>
    </div>
  );
}
