import { useState, useEffect, useCallback } from 'react';
import { GitHubUser, GitHubRepo, GitHubEvent } from './types';
import { fetchUser, fetchRepos, fetchEvents } from './services/github';
import ProfileCard from './components/ProfileCard';
import RepoList from './components/RepoList';
import EventsList from './components/EventsList';

export default function App() {
  const [username, setUsername] = useState('');
  const [searchInput, setSearchInput] = useState('');
  const [user, setUser] = useState<GitHubUser | null>(null);
  const [repos, setRepos] = useState<GitHubRepo[]>([]);
  const [events, setEvents] = useState<GitHubEvent[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<'repos' | 'events'>('repos');
  const [repoFilter, setRepoFilter] = useState('');

  const searchUser = useCallback(async (name: string) => {
    if (!name.trim()) return;
    setLoading(true);
    setError(null);
    try {
      const [userData, reposData, eventsData] = await Promise.all([
        fetchUser(name.trim()),
        fetchRepos(name.trim()),
        fetchEvents(name.trim()),
      ]);
      setUser(userData);
      setRepos(reposData);
      setEvents(eventsData);
      setUsername(name.trim());
    } catch (err: any) {
      setError(err.message || 'Произошла ошибка');
      setUser(null);
      setRepos([]);
      setEvents([]);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    searchUser('torvalds');
  }, [searchUser]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    searchUser(searchInput);
  };

  const filteredRepos = repos.filter((repo) =>
    repo.name.toLowerCase().includes(repoFilter.toLowerCase()) ||
    (repo.description || '').toLowerCase().includes(repoFilter.toLowerCase()) ||
    (repo.language || '').toLowerCase().includes(repoFilter.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-[#0d1117] text-[#c9d1d9]">
      {/* Header */}
      <header className="bg-[#161b22] border-b border-[#30363d] sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <svg className="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 16 16">
              <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z"/>
            </svg>
            <h1 className="text-xl font-bold text-white hidden sm:block">GitHub Dashboard</h1>
          </div>

          <form onSubmit={handleSubmit} className="flex items-center gap-2 flex-1 max-w-md ml-4">
            <div className="relative flex-1">
              <svg
                className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#8b949e]"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                />
              </svg>
              <input
                type="text"
                placeholder="Поиск пользователя GitHub..."
                value={searchInput}
                onChange={(e) => setSearchInput(e.target.value)}
                className="w-full bg-[#0d1117] border border-[#30363d] rounded-lg pl-10 pr-4 py-2 text-sm text-[#c9d1d9] placeholder-[#8b949e] focus:outline-none focus:border-[#58a6ff] focus:ring-1 focus:ring-[#58a6ff] transition-colors"
              />
            </div>
            <button
              type="submit"
              disabled={loading}
              className="bg-[#238636] hover:bg-[#2ea043] text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Найти
            </button>
          </form>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 py-6">
        {loading && (
          <div className="flex items-center justify-center py-20">
            <div className="flex flex-col items-center gap-4">
              <div className="w-12 h-12 border-4 border-[#30363d] border-t-[#58a6ff] rounded-full animate-spin" />
              <p className="text-[#8b949e]">Загрузка данных...</p>
            </div>
          </div>
        )}

        {error && (
          <div className="bg-[#f8514926] border border-[#f8514966] rounded-xl p-6 text-center">
            <div className="text-4xl mb-3">😕</div>
            <p className="text-[#f85149] font-medium">{error}</p>
            <p className="text-[#8b949e] text-sm mt-2">Проверьте имя пользователя и попробуйте снова</p>
          </div>
        )}

        {!loading && !error && user && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Left Sidebar - Profile */}
            <div className="lg:col-span-4 xl:col-span-3">
              <div className="sticky top-20">
                <ProfileCard user={user} />

                {/* Language Stats */}
                {repos.length > 0 && (
                  <div className="bg-[#161b22] border border-[#30363d] rounded-xl p-5 mt-4">
                    <h3 className="text-sm font-semibold text-white mb-3">Языки программирования</h3>
                    <div className="flex flex-wrap gap-2">
                      {Object.entries(
                        repos.reduce<Record<string, number>>((acc, repo) => {
                          if (repo.language) {
                            acc[repo.language] = (acc[repo.language] || 0) + 1;
                          }
                          return acc;
                        }, {})
                      )
                        .sort((a, b) => b[1] - a[1])
                        .slice(0, 8)
                        .map(([lang, count]) => (
                          <span
                            key={lang}
                            className="text-xs bg-[#30363d] text-[#c9d1d9] px-2.5 py-1 rounded-full"
                          >
                            {lang} ({count})
                          </span>
                        ))}
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Right Content - Repos & Events */}
            <div className="lg:col-span-8 xl:col-span-9">
              {/* Tabs */}
              <div className="flex items-center gap-1 border-b border-[#30363d] mb-5">
                <button
                  onClick={() => setActiveTab('repos')}
                  className={`px-4 py-3 text-sm font-medium border-b-2 transition-colors ${
                    activeTab === 'repos'
                      ? 'border-[#f78166] text-white'
                      : 'border-transparent text-[#8b949e] hover:text-[#c9d1d9]'
                  }`}
                >
                  <span className="flex items-center gap-2">
                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 16 16">
                      <path d="M2 2.5A2.5 2.5 0 014.5 0h8.75a.75.75 0 01.75.75v12.5a.75.75 0 01-.75.75h-2.5a.75.75 0 010-1.5h1.75v-2h-8a1 1 0 00-.714 1.7.75.75 0 01-1.072 1.05A2.495 2.495 0 012 11.5v-9zm10.5-1h-8a1 1 0 00-1 1v6.708A2.486 2.486 0 014.5 9h8V1.5z"/>
                    </svg>
                    Репозитории
                    <span className="bg-[#30363d] text-[#c9d1d9] text-xs px-2 py-0.5 rounded-full">
                      {repos.length}
                    </span>
                  </span>
                </button>
                <button
                  onClick={() => setActiveTab('events')}
                  className={`px-4 py-3 text-sm font-medium border-b-2 transition-colors ${
                    activeTab === 'events'
                      ? 'border-[#f78166] text-white'
                      : 'border-transparent text-[#8b949e] hover:text-[#c9d1d9]'
                  }`}
                >
                  <span className="flex items-center gap-2">
                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 16 16">
                      <path d="M1.5 8a6.5 6.5 0 1113 0 6.5 6.5 0 01-13 0zM8 0a8 8 0 100 16A8 8 0 008 0zm.5 4.75a.75.75 0 00-1.5 0v3.5a.75.75 0 00.37.65l2.5 1.5a.75.75 0 10.76-1.3L8.5 7.44V4.75z"/>
                    </svg>
                    Активность
                    <span className="bg-[#30363d] text-[#c9d1d9] text-xs px-2 py-0.5 rounded-full">
                      {events.length}
                    </span>
                  </span>
                </button>
              </div>

              {/* Repos Tab */}
              {activeTab === 'repos' && (
                <div>
                  <div className="mb-4">
                    <div className="relative">
                      <svg
                        className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#8b949e]"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M3 4a1 1 0 011-1h12a1 1 0 011 1v2a1 1 0 01-1 1H4a1 1 0 01-1-1V4zm0 6a1 1 0 011-1h12a1 1 0 011 1v2a1 1 0 01-1 1H4a1 1 0 01-1-1v-2zm0 6a1 1 0 011-1h12a1 1 0 011 1v2a1 1 0 01-1 1H4a1 1 0 01-1-1v-2z"
                        />
                      </svg>
                      <input
                        type="text"
                        placeholder="Фильтр репозиториев..."
                        value={repoFilter}
                        onChange={(e) => setRepoFilter(e.target.value)}
                        className="w-full bg-[#0d1117] border border-[#30363d] rounded-lg pl-10 pr-4 py-2 text-sm text-[#c9d1d9] placeholder-[#8b949e] focus:outline-none focus:border-[#58a6ff] focus:ring-1 focus:ring-[#58a6ff] transition-colors"
                      />
                    </div>
                  </div>
                  <RepoList repos={filteredRepos} />
                  {filteredRepos.length === 0 && (
                    <div className="text-center text-[#8b949e] py-12">
                      <div className="text-4xl mb-3">🔍</div>
                      <p>Репозитории не найдены</p>
                    </div>
                  )}
                </div>
              )}

              {/* Events Tab */}
              {activeTab === 'events' && (
                <div className="bg-[#161b22] border border-[#30363d] rounded-xl p-4">
                  <EventsList events={events} />
                </div>
              )}
            </div>
          </div>
        )}

        {/* Initial State */}
        {!loading && !error && !user && (
          <div className="flex flex-col items-center justify-center py-20">
            <svg className="w-24 h-24 text-[#30363d] mb-6" fill="currentColor" viewBox="0 0 16 16">
              <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z"/>
            </svg>
            <h2 className="text-2xl font-bold text-white mb-2">Добро пожаловать в GitHub Dashboard</h2>
            <p className="text-[#8b949e] text-center max-w-md">
              Введите имя пользователя GitHub в поисковую строку выше, чтобы просмотреть профиль,
              репозитории и активность
            </p>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="border-t border-[#30363d] mt-12 py-6">
        <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="flex items-center gap-2 text-[#8b949e] text-sm">
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 16 16">
              <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z"/>
            </svg>
            <span>GitHub Dashboard — подключено к GitHub API</span>
          </div>
          <p className="text-[#8b949e] text-xs">
            Используется публичный API GitHub без аутентификации
          </p>
        </div>
      </footer>
    </div>
  );
}
