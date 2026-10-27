import { GitHubUser } from '../types';

interface Props {
  user: GitHubUser;
}

export default function ProfileCard({ user }: Props) {
  const formatDate = (dateStr: string) => {
    return new Date(dateStr).toLocaleDateString('ru-RU', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };

  return (
    <div className="bg-[#161b22] border border-[#30363d] rounded-xl p-6 flex flex-col items-center">
      <img
        src={user.avatar_url}
        alt={user.login}
        className="w-32 h-32 rounded-full border-4 border-[#30363d] shadow-lg"
      />
      <h2 className="text-2xl font-bold text-white mt-4">{user.name || user.login}</h2>
      <a
        href={user.html_url}
        target="_blank"
        rel="noopener noreferrer"
        className="text-[#58a6ff] hover:underline text-sm"
      >
        @{user.login}
      </a>

      {user.bio && (
        <p className="text-[#8b949e] text-center mt-3 text-sm leading-relaxed">
          {user.bio}
        </p>
      )}

      <div className="flex gap-6 mt-5">
        <div className="text-center">
          <div className="text-xl font-bold text-white">{user.public_repos}</div>
          <div className="text-xs text-[#8b949e]">Репозиториев</div>
        </div>
        <div className="text-center">
          <div className="text-xl font-bold text-white">{user.followers}</div>
          <div className="text-xs text-[#8b949e]">Подписчиков</div>
        </div>
        <div className="text-center">
          <div className="text-xl font-bold text-white">{user.following}</div>
          <div className="text-xs text-[#8b949e]">Подписок</div>
        </div>
      </div>

      <div className="mt-5 w-full space-y-2">
        {user.location && (
          <div className="flex items-center gap-2 text-[#8b949e] text-sm">
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 16 16">
              <path d="M16 8C16 3.58 12.42 0 8 0S0 3.58 0 8c0 3.17 1.85 5.91 4.53 7.18.34.15.65-.14.65-.33v-1.27c-1.86.4-2.56-.9-2.56-.9-.35-.88-.85-1.12-.85-1.12-.7-.47.05-.46.05-.46.77.05 1.17.79 1.17.79.68 1.16 1.79.82 2.22.63.07-.49.27-.82.49-1.01-1.7-.19-3.49-.85-3.49-3.78 0-.83.3-1.52.78-2.05-.08-.19-.34-.96.07-2 0 0 .64-.2 2.1.78a7.27 7.27 0 013.8 0c1.46-.98 2.1-.78 2.1-.78.41 1.04.15 1.81.07 2 .49.53.78 1.22.78 2.05 0 2.94-1.79 3.58-3.5 3.77.27.24.52.7.52 1.42v2.1c0 .19.31.49.66.33C14.15 13.91 16 11.17 16 8z"/>
            </svg>
            <span>{user.location}</span>
          </div>
        )}
        {user.company && (
          <div className="flex items-center gap-2 text-[#8b949e] text-sm">
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 16 16">
              <path d="M1.75 0A1.75 1.75 0 000 1.75v12.5C0 15.216.784 16 1.75 16h12.5A1.75 1.75 0 0016 14.25V1.75A1.75 1.75 0 0014.25 0H1.75zM1.5 1.75a.25.25 0 01.25-.25h12.5a.25.25 0 01.25.25v12.5a.25.25 0 01-.25.25H1.75a.25.25 0 01-.25-.25V1.75zM7 6.75A.75.75 0 006.25 6h-2a.75.75 0 00-.75.75v2c0 .414.336.75.75.75h2A.75.75 0 007 8.75v-2zm.75-.75a.75.75 0 01.75.75v2a.75.75 0 01-.75.75h-2a.75.75 0 01-.75-.75v-2A.75.75 0 015.75 6h2zM12 6.75A.75.75 0 0011.25 6h-2a.75.75 0 00-.75.75v2c0 .414.336.75.75.75h2a.75.75 0 00.75-.75v-2zm.75-.75a.75.75 0 01.75.75v2a.75.75 0 01-.75.75h-2a.75.75 0 01-.75-.75v-2A.75.75 0 0110.75 6h2z"/>
            </svg>
            <span>{user.company}</span>
          </div>
        )}
        {user.blog && (
          <div className="flex items-center gap-2 text-[#8b949e] text-sm">
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 16 16">
              <path d="M7.775 3.275a.75.75 0 001.06 1.06l1.25-1.25a2 2 0 112.83 2.83l-2.5 2.5a2 2 0 01-2.83 0 .75.75 0 00-1.06 1.06 3.5 3.5 0 004.95 0l2.5-2.5a3.5 3.5 0 00-4.95-4.95l-1.25 1.25zm-4.69 9.64a2 2 0 010-2.83l2.5-2.5a2 2 0 012.83 0 .75.75 0 001.06-1.06 3.5 3.5 0 00-4.95 0l-2.5 2.5a3.5 3.5 0 004.95 4.95l1.25-1.25a.75.75 0 00-1.06-1.06l-1.25 1.25a2 2 0 01-2.83 0z"/>
            </svg>
            <a
              href={user.blog.startsWith('http') ? user.blog : `https://${user.blog}`}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#58a6ff] hover:underline"
            >
              {user.blog}
            </a>
          </div>
        )}
        {user.twitter_username && (
          <div className="flex items-center gap-2 text-[#8b949e] text-sm">
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
              <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
            </svg>
            <a
              href={`https://twitter.com/${user.twitter_username}`}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#58a6ff] hover:underline"
            >
              @{user.twitter_username}
            </a>
          </div>
        )}
        <div className="flex items-center gap-2 text-[#8b949e] text-sm">
          <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 16 16">
            <path d="M4.75 0a.75.75 0 01.75.75V2h5V.75a.75.75 0 011.5 0V2h1.25c.966 0 1.75.784 1.75 1.75v10.5A1.75 1.75 0 0113.25 16H2.75A1.75 1.75 0 011 14.25V3.75C1 2.784 1.784 2 2.75 2H4V.75A.75.75 0 014.75 0zm0 3.5h-2a.25.25 0 00-.25.25V5h11V3.75a.25.25 0 00-.25-.25h-2v.75a.75.75 0 01-1.5 0v-.75h-5v.75a.75.75 0 01-1.5 0V3.5zm-2.25 3v7.75c0 .138.112.25.25.25h10.5a.25.25 0 00.25-.25V6.5h-11z"/>
          </svg>
          <span>Присоединился {formatDate(user.created_at)}</span>
        </div>
      </div>
    </div>
  );
}
