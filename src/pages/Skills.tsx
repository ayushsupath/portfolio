import PageHeader from '../components/ui/PageHeader';
import Card from '../components/ui/Card';
import Tag from '../components/ui/Tag';

interface Skill {
  name: string;
  category: string;
}

const skills: Skill[] = [
  { name: 'JavaScript', category: 'Programming' },
  { name: 'Java', category: 'Programming' },
  { name: 'Python', category: 'Programming' },
  { name: 'React.js', category: 'Frontend' },
  { name: 'Next.js', category: 'Frontend' },
  { name: 'Node.js', category: 'Backend' },
  { name: 'Express.js', category: 'Backend' },
  { name: 'MongoDB', category: 'Database' },
  { name: 'MySQL', category: 'Database' },
  { name: 'AWS', category: 'Cloud' },
  { name: 'Docker', category: 'DevOps' },
  { name: 'Git', category: 'Tools' },
  { name: 'GitHub', category: 'Tools' },
  { name: 'Postman', category: 'Tools' },
  { name: 'VS Code', category: 'Tools' },
  { name: 'RESTful APIs', category: 'Core Concepts' },
  { name: 'Responsive Design', category: 'Core Concepts' },
  { name: 'Computer Network', category: 'Core Concepts' },
  { name: 'Data Structures', category: 'Core Concepts' },
  { name: 'OOPs', category: 'Core Concepts' },
  { name: 'DBMS', category: 'Core Concepts' },
  { name: 'Bolt.ai', category: 'AI Tools' },
  { name: 'Cursor.ai', category: 'AI Tools' },
  { name: 'Lovable.ai', category: 'AI Tools' }
];

const categories = ['Programming', 'Frontend', 'Backend', 'Database', 'Cloud', 'DevOps', 'Tools', 'Core Concepts', 'AI Tools'];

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
