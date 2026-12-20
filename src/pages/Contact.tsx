import type { LucideIcon } from 'lucide-react';
import { Mail, Phone, MapPin, Github, Linkedin, Send } from 'lucide-react';
import PageHeader from '../components/ui/PageHeader';
import Card from '../components/ui/Card';
import { EMAIL, GITHUB_URL, LINKEDIN_URL } from '../config/links';
import { ctaBase, ctaSolid, focusRing } from '../components/ui/styles';

interface ContactItem {
  icon: LucideIcon;
  title: string;
  value: string;
  href?: string;
}

interface SocialLink {
  icon: LucideIcon;
  label: string;
  href: string;
}

const contactItems: ContactItem[] = [
  {
    icon: Mail,
    title: 'Email',
    value: EMAIL,
    href: `mailto:${EMAIL}`
  },
  {
    icon: Phone,
    title: 'Phone',
    value: '+91 8718801591',
    href: 'tel:+918718801591'
  },
  {
    icon: MapPin,
    title: 'Location',
    value: 'Indore, India'
  }
];

const socials: SocialLink[] = [
  {
    icon: Github,
    label: 'GitHub',
    href: GITHUB_URL
  },
  {
    icon: Linkedin,
    label: 'LinkedIn',
    href: LINKEDIN_URL
  }
];

export default function Contact() {
  return (
    <div className="min-h-screen bg-dark-bg pt-28 pb-20 px-4 md:px-8">
      <div className="max-w-5xl mx-auto">
        <PageHeader
          title="Let's"
          accent="Connect"
          subtitle="Feel free to reach out for opportunities, collaborations, or just to say hi!"
        />

        <ul className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6 mb-10 md:mb-16">
          {contactItems.map(({ icon: Icon, title, value, href }) => {
            const content = (
              <Card interactive={Boolean(href)} className="h-full">
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl border border-white/10">
                  <Icon aria-hidden="true" className="h-6 w-6 text-lime-neon" />
                </div>
                <h2 className="text-lg font-bold text-white mb-1">{title}</h2>
                <p className="text-sm md:text-base text-zinc-400 break-all">{value}</p>
              </Card>
            );
            return (
              <li key={title}>
                {href ? (
                  <a href={href} className={`block h-full rounded-2xl ${focusRing}`}>
                    {content}
                  </a>
                ) : (
                  content
                )}
              </li>
            );
          })}
        </ul>

        <Card className="text-center">
          <h2 className="text-2xl md:text-4xl font-black tracking-tighter uppercase text-white mb-6 md:mb-8">
            Find me on
          </h2>
          <ul className="flex justify-center gap-4 mb-8 md:mb-10">
            {socials.map(({ icon: Icon, label, href }) => (
              <li key={label}>
                <a
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className={`flex h-12 w-12 md:h-14 md:w-14 items-center justify-center rounded-full border border-white/20 text-white transition-colors hover:border-lime-neon hover:text-lime-neon ${focusRing}`}
                >
                  <Icon aria-hidden="true" className="h-5 w-5 md:h-6 md:w-6" />
                </a>
              </li>
            ))}
          </ul>

          <a href={`mailto:${EMAIL}`} className={`${ctaBase} ${ctaSolid} ${focusRing}`}>
            <Send aria-hidden="true" className="h-5 w-5" />
            <span>Get In Touch</span>
          </a>
        </Card>
      </div>
    </div>
  );
}
