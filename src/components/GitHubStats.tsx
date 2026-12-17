import { Github } from 'lucide-react';
import { useEffect, useState } from 'react';
import { GitHubCalendar } from 'react-github-calendar';
import { GITHUB_URL, GITHUB_USERNAME } from '../config/links';

interface GitHubRepo {
  stargazers_count: number;
  language: string | null;
  fork: boolean;
}

interface LanguageStat {
  lang: string;
  percent: number;
  color: string;
}

const CURRENT_YEAR = new Date().getFullYear();
const YEARS = Array.from({ length: 4 }, (_, i) => CURRENT_YEAR - i);

const languageColorMap: Record<string, string> = {
  TypeScript: 'from-blue-500 to-cyan-500',
  JavaScript: 'from-yellow-500 to-orange-500',
  Python: 'from-blue-600 to-yellow-600',
  HTML: 'from-orange-500 to-red-500',
  CSS: 'from-pink-500 to-red-500',
  Other: 'from-slate-500 to-slate-400',
};

export default function GitHubStats() {
  const gitHubUsername = GITHUB_USERNAME;
  const [windowWidth, setWindowWidth] = useState(typeof window !== 'undefined' ? window.innerWidth : 1024);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [selectedYear, setSelectedYear] = useState<number>(CURRENT_YEAR);
  const [publicRepos, setPublicRepos] = useState<number>(0);
  const [followers, setFollowers] = useState<number>(0);
  const [totalStars, setTotalStars] = useState<number>(0);
  const [topLanguages, setTopLanguages] = useState<LanguageStat[]>([]);

  useEffect(() => {
    const handleResize = () => setWindowWidth(window.innerWidth);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  useEffect(() => {
    let isMounted = true;

    async function loadGitHubData() {
      try {
        const [userRes, reposRes] = await Promise.all([
          fetch(`https://api.github.com/users/${gitHubUsername}`),
          fetch(`https://api.github.com/users/${gitHubUsername}/repos?per_page=100`),
        ]);

        if (!userRes.ok) {
          throw new Error(`GitHub user API returned ${userRes.status}`);
        }
        if (!reposRes.ok) {
          throw new Error(`GitHub repos API returned ${reposRes.status}`);
        }

        const userData = await userRes.json();
        const reposData: GitHubRepo[] = await reposRes.json();

        if (!isMounted) return;

        // Fallbacks for user data fields
        setPublicRepos(userData?.public_repos ?? 0);
        setFollowers(userData?.followers ?? 0);

        // Safeguard against non-array responses (e.g. rate limit error objects)
        const safeReposData = Array.isArray(reposData) ? reposData : [];
        // Only count original work: forked repos inflate stars and skew languages
        const ownRepos = safeReposData.filter((repo) => repo?.fork !== true);

        const starCount = ownRepos.reduce(
          (sum: number, repo: GitHubRepo) => sum + (repo?.stargazers_count || 0),
          0
        );
        setTotalStars(starCount);

        const languageCounts = ownRepos.reduce<Record<string, number>>((acc, repo: GitHubRepo) => {
          const language = repo?.language || 'Other';
          acc[language] = (acc[language] || 0) + 1;
          return acc;
        }, {});

        const totalLanguageCount = Object.values(languageCounts).reduce((sum, value) => sum + value, 0);
        const sortedLanguages = Object.entries(languageCounts)
          .sort((a, b) => b[1] - a[1])
          .slice(0, 4)
          .map(([lang, count]) => ({
            lang: lang === 'Other' ? 'Other' : lang,
            percent: totalLanguageCount ? Math.round((count / totalLanguageCount) * 100) : 0,
            color: languageColorMap[lang] ?? languageColorMap.Other,
          }));

        setTopLanguages(sortedLanguages);
      } catch (err) {
        if (!isMounted) return;
        setError(err instanceof Error ? err.message : 'Failed to load GitHub statistics');
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    }

    loadGitHubData();
    return () => {
      isMounted = false;
    };
  }, [gitHubUsername]);

  const isMobile = windowWidth < 768;
  const blockSize = isMobile ? 9 : 13;
  const blockMargin = isMobile ? 2 : 4;
  const fontSize = isMobile ? 10 : 13;

  return (
    <section className="bg-dark-bg py-20 md:py-32 px-4 md:px-8 relative">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="flex items-center justify-center gap-3 mb-4">
            <Github className="w-8 h-8 text-lime-neon" />
            <h2 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-green-400 to-blue-500 bg-clip-text text-transparent">
              GitHub Statistics
            </h2>
          </div>
          <p className="text-gray-400 text-lg mt-2">
            Real-time insights from my GitHub profile
          </p>
        </div>

        {error ? (
          <div className="bg-red-500/10 border border-red-500/20 rounded-2xl p-6 mb-10 text-red-200">
            <p className="font-medium">Couldn't load GitHub stats</p>
          </div>
        ) : null}

        {/* Stats Grid */}
        <div className="grid md:grid-cols-2 gap-8 mb-12">
          {/* Main Stats Card */}
          <div className="relative bg-gradient-to-br from-slate-900 to-slate-800 rounded-2xl p-8 border border-white/10 hover:border-lime-neon/30 transition-all duration-300 overflow-hidden group">
            <div className="absolute inset-0 bg-gradient-to-r from-lime-neon/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            <div className="relative z-10">
              <h3 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
                <div className="w-3 h-3 bg-lime-neon rounded-full"></div>
                GitHub Profile Overview
              </h3>
              <div className="space-y-4">
                <div className="flex justify-between items-center p-3 bg-white/5 rounded-lg hover:bg-white/10 transition">
                  <span className="text-gray-400">Public Repositories</span>
                  <span className="text-2xl font-bold text-lime-neon">
                    {loading || error ? '—' : publicRepos}
                  </span>
                </div>
                <div className="flex justify-between items-center p-3 bg-white/5 rounded-lg hover:bg-white/10 transition">
                  <span className="text-gray-400">Total Stars</span>
                  <span className="text-2xl font-bold text-cyan-400">
                    {loading || error ? '—' : totalStars}
                  </span>
                </div>
                <div className="flex justify-between items-center p-3 bg-white/5 rounded-lg hover:bg-white/10 transition">
                  <span className="text-gray-400">GitHub Followers</span>
                  <span className="text-2xl font-bold text-purple-400">
                    {loading || error ? '—' : followers}
                  </span>
                </div>
              </div>
              <a
                href={GITHUB_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 w-full inline-flex items-center justify-center gap-2 px-6 py-3 bg-lime-neon text-slate-900 font-semibold rounded-lg hover:bg-lime-neon/90 transition transform hover:-translate-y-0.5"
              >
                <Github className="w-5 h-5" />
                Visit GitHub Profile
              </a>
            </div>
          </div>

          {/* Top Languages */}
          <div className="relative bg-gradient-to-br from-slate-900 to-slate-800 rounded-2xl p-8 border border-white/10 hover:border-blue-400/30 transition-all duration-300 overflow-hidden group">
            <div className="absolute inset-0 bg-gradient-to-r from-blue-400/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            <div className="relative z-10">
              <h3 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
                <div className="w-3 h-3 bg-blue-400 rounded-full"></div>
                Top Languages
              </h3>
              <div className="space-y-4">
                {loading &&
                  [0, 1, 2, 3].map((i) => (
                    <div key={i} className="animate-pulse">
                      <div className="flex justify-between items-center mb-2">
                        <div className="h-4 w-24 bg-white/10 rounded"></div>
                        <div className="h-4 w-8 bg-white/10 rounded"></div>
                      </div>
                      <div className="w-full h-2 bg-white/10 rounded-full"></div>
                    </div>
                  ))}
                {!loading && error && (
                  <p className="text-gray-400 text-sm">Couldn't load GitHub stats</p>
                )}
                {!loading && !error && topLanguages.map((item) => (
                  <div key={item.lang}>
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-gray-300 font-medium">{item.lang}</span>
                      <span className={`text-sm font-bold bg-gradient-to-r ${item.color} bg-clip-text text-transparent`}>
                        {item.percent}%
                      </span>
                    </div>
                    <div className="w-full h-2 bg-white/10 rounded-full overflow-hidden">
                      <div
                        className={`h-full bg-gradient-to-r ${item.color} rounded-full transition-all duration-500 ease-out`}
                        style={{ width: `${item.percent}%` }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Contribution Activity */}
        <div>
          <div className="bg-gradient-to-br from-slate-900 to-slate-800 rounded-2xl p-6 border border-white/10 hover:border-purple-400/30 transition-all duration-300 min-h-[350px]">
            <div className="flex flex-col lg:flex-row gap-6">
              {/* Left: Calendar & Legend */}
              <div className="flex-1 min-w-0">
                <div className="text-gray-300 mb-4 font-bold">Contribution Activity Graph</div>
                <div className="w-full overflow-x-auto touch-pan-x py-6 px-4 bg-white/5 rounded-xl thin-scrollbar">
                  <div className="min-w-max pb-2">
                    <GitHubCalendar
                      key={selectedYear}
                      username={gitHubUsername}
                      year={selectedYear}
                      colorScheme="dark"
                      theme={{
                        dark: ['#1e293b', '#0f2f1d', '#15803d', '#22c55e', '#bef264'],
                      }}
                      fontSize={fontSize}
                      blockSize={blockSize}
                      blockMargin={blockMargin}
                      labels={{
                        totalCount: '{{count}} contributions in {{year}}',
                      }}
                    />
                  </div>
                </div>
              </div>

              {/* Right: Year List Selector */}
              <div className="flex lg:flex-col gap-2 flex-wrap lg:justify-start justify-center">
                {YEARS.map((y) => (
                  <button
                    key={y}
                    onClick={() => setSelectedYear(y)}
                    className={`px-3 py-1.5 sm:px-4 sm:py-2 rounded-lg text-xs sm:text-sm font-semibold transition ${
                      selectedYear === y
                        ? 'bg-lime-neon text-slate-900 shadow-md shadow-lime-neon/20'
                        : 'bg-white/5 text-gray-400 hover:bg-white/10'
                    }`}
                  >
                    {y}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* CTA Button */}
        <div className="text-center mt-12">
          <a
            href={GITHUB_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-3 px-8 py-4 bg-gradient-to-r from-lime-neon to-cyan-400 text-slate-900 font-bold rounded-lg hover:shadow-lg hover:shadow-lime-neon/30 transition transform hover:-translate-y-1"
          >
            <Github className="w-6 h-6" />
            Explore All GitHub Projects
          </a>
        </div>
      </div>
    </section>
  );
}
