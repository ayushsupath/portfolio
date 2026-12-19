import Hero3D from '../components/Hero3D';
import GitHubStats from '../components/GitHubStats';
import LeetCodeStats from '../components/LeetCodeStats';

export default function Home() {
  return (
    <div className="bg-dark-bg">
      <Hero3D />

      {/* About snippet */}
      <section className="bg-dark-bg py-20 md:py-32 px-4 md:px-8 z-20 relative border-t border-white/5">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row gap-6 md:gap-16 items-start">
          <div className="w-full md:w-1/3">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-black tracking-tighter uppercase text-white">
              About <span className="text-lime-neon">Me</span>
            </h2>
          </div>
          <div className="w-full md:w-2/3">
            <p className="text-lg md:text-xl lg:text-2xl text-zinc-400 leading-relaxed font-light">
              Motivated MCA student at SGSITS with strong skills in full-stack development and a background in Cloud and Information Security. Experienced in building scalable web apps and passionate about learning and solving real-world problems. Seeking internship or entry-level role to contribute technical skills and grow professionally.
            </p>
          </div>
        </div>
      </section>

      {/* GitHub Stats Section */}
      <GitHubStats />

      {/* LeetCode Stats Section */}
      <LeetCodeStats />
    </div>
  );
}
