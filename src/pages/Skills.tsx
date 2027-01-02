import PageHeader from '../components/ui/PageHeader';
import Card from '../components/ui/Card';
import Tag from '../components/ui/Tag';

interface Skill {
  name: string;
  category: string;
}

const skills: Skill[] = [
  { name: 'Java', category: 'Languages' },
  { name: 'Python', category: 'Languages' },
  { name: 'JavaScript', category: 'Languages' },
  { name: 'TypeScript', category: 'Languages' },
  { name: 'SQL', category: 'Languages' },
  { name: 'React.js', category: 'Frontend' },
  { name: 'Next.js', category: 'Frontend' },
  { name: 'Tailwind CSS', category: 'Frontend' },
  { name: 'HTML/CSS', category: 'Frontend' },
  { name: 'Vite', category: 'Frontend' },
  { name: 'Node.js', category: 'Backend' },
  { name: 'Express.js', category: 'Backend' },
  { name: 'FastAPI', category: 'Backend' },
  { name: 'Spring Boot', category: 'Backend' },
  { name: 'REST API Design', category: 'Backend' },
  { name: 'MySQL', category: 'Databases' },
  { name: 'PostgreSQL', category: 'Databases' },
  { name: 'MongoDB', category: 'Databases' },
  { name: 'SQLAlchemy (ORM)', category: 'Databases' },
  { name: 'Azure Blob Storage', category: 'Cloud & Tools' },
  { name: 'Vercel', category: 'Cloud & Tools' },
  { name: 'Render', category: 'Cloud & Tools' },
  { name: 'Git', category: 'Cloud & Tools' },
  { name: 'GitHub', category: 'Cloud & Tools' },
  { name: 'Postman', category: 'Cloud & Tools' },
  { name: 'Figma', category: 'Cloud & Tools' },
  { name: 'VS Code', category: 'Cloud & Tools' },
  { name: 'Data Structures', category: 'Fundamentals' },
  { name: 'OOPs', category: 'Fundamentals' },
  { name: 'DBMS', category: 'Fundamentals' },
  { name: 'Code Review', category: 'Fundamentals' },
  { name: 'API Testing', category: 'Fundamentals' },
  { name: 'Machine Learning', category: 'AI & Data' },
  { name: 'Deep Learning', category: 'AI & Data' },
  { name: 'LLM', category: 'AI & Data' },
  { name: 'NLP', category: 'AI & Data' },
  { name: 'NumPy', category: 'AI & Data' },
  { name: 'Pandas', category: 'AI & Data' },
  { name: 'Scikit-learn', category: 'AI & Data' }
];

const categories = ['Languages', 'Frontend', 'Backend', 'Databases', 'Cloud & Tools', 'Fundamentals', 'AI & Data'];

export default function Skills() {
  return (
    <div className="min-h-screen bg-dark-bg pt-28 pb-20 px-4 md:px-8">
      <div className="max-w-6xl mx-auto">
        <PageHeader
          title="Technical"
          accent="Skills"
          subtitle="Technologies and tools I work with to build amazing products"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
          {categories.map((category) => {
            const categorySkills = skills.filter((s) => s.category === category);
            if (categorySkills.length === 0) return null;
            return (
              <Card as="article" key={category}>
                <h2 className="text-lg md:text-xl font-bold uppercase tracking-tight text-white mb-4">{category}</h2>
                <ul className="flex flex-wrap gap-2">
                  {categorySkills.map((skill) => (
                    <li key={skill.name} className="max-w-full">
                      <Tag>{skill.name}</Tag>
                    </li>
                  ))}
                </ul>
              </Card>
            );
          })}
        </div>
      </div>
    </div>
  );
}
