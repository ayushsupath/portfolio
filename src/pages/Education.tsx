import { GraduationCap } from 'lucide-react';
import PageHeader from '../components/ui/PageHeader';
import Card from '../components/ui/Card';

interface EducationItem {
  degree: string;
  institution: string;
  status: string;
}

const education: EducationItem[] = [
  {
    degree: 'Master of Computer Applications (MCA)',
    institution: 'SGSITS, Indore, MP',
    status: '2025 – Present'
  },
  {
    degree: 'Bachelor of Science (B.Sc.) in Computer Science',
    institution: 'Medi-Caps University, Rau, Indore, MP',
    status: '2021 – 2025 | CGPA: 7.09'
  },
  {
    degree: '12th Class (Higher Secondary)',
    institution: 'Rajeswar Hr. Sec School, Mhow, Indore, MP',
    status: '2020 – 2021 | 63.4%'
  },
  {
    degree: '10th Class (Secondary)',
    institution: 'Rajeswar Hr. Sec School, Mhow, Indore, MP',
    status: '2018 – 2019 | 64.4%'
  }
];

export default function Education() {
  return (
    <div className="min-h-screen bg-dark-bg pt-28 pb-20 px-4 md:px-8">
      <div className="max-w-5xl mx-auto">
        <PageHeader accent="Education" subtitle="My academic journey and qualifications" />

        <div className="relative">
          {/* Timeline line (md+) */}
          <div aria-hidden="true" className="absolute left-[7px] top-0 bottom-0 hidden w-px bg-white/10 md:block" />

          <ol className="space-y-4 md:space-y-8">
            {education.map((edu) => (
              <li key={edu.degree} className="relative md:pl-12">
                {/* Timeline dot (md+) */}
                <span
                  aria-hidden="true"
                  className="absolute left-0 top-8 hidden h-[15px] w-[15px] rounded-full border-4 border-dark-bg bg-lime-neon md:block"
                />

                <Card>
                  <div className="flex flex-col md:flex-row md:items-start gap-4 md:gap-6">
                    <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-xl border border-white/10">
                      <GraduationCap aria-hidden="true" className="h-6 w-6 text-lime-neon" />
                    </div>
                    <div className="min-w-0">
                      <h2 className="text-lg md:text-2xl font-bold text-white mb-2">{edu.degree}</h2>
                      <p className="text-base md:text-lg text-zinc-400 mb-1">{edu.institution}</p>
                      <p className="text-sm md:text-base font-semibold text-lime-neon">{edu.status}</p>
                    </div>
                  </div>
                </Card>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </div>
  );
}
