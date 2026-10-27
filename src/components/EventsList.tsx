import { GitHubEvent } from '../types';

interface Props {
  events: GitHubEvent[];
}

function getEventIcon(type: string): { icon: string; color: string } {
  switch (type) {
    case 'PushEvent':
      return { icon: '📦', color: 'text-green-400' };
    case 'CreateEvent':
      return { icon: '🌿', color: 'text-green-400' };
    case 'DeleteEvent':
      return { icon: '🗑️', color: 'text-red-400' };
    case 'IssuesEvent':
      return { icon: '📋', color: 'text-blue-400' };
    case 'PullRequestEvent':
      return { icon: '🔀', color: 'text-purple-400' };
    case 'WatchEvent':
      return { icon: '⭐', color: 'text-yellow-400' };
    case 'ForkEvent':
      return { icon: '🍴', color: 'text-blue-300' };
    case 'IssueCommentEvent':
      return { icon: '💬', color: 'text-gray-400' };
    case 'ReleaseEvent':
      return { icon: '🚀', color: 'text-green-300' };
    default:
      return { icon: '📌', color: 'text-gray-400' };
  }
}

function getEventDescription(event: GitHubEvent): string {
  switch (event.type) {
    case 'PushEvent': {
      const count = event.payload?.commits?.length || 0;
      return `Отправил ${count} коммит(ов)`;
    }
    case 'CreateEvent': {
      const refType = event.payload?.ref_type || 'branch';
      const ref = event.payload?.ref || '';
      return `Создал ${refType}${ref ? ` "${ref}"` : ''}`;
    }
    case 'DeleteEvent': {
      const refType = event.payload?.ref_type || 'branch';
      return `Удалил ${refType}`;
    }
    case 'IssuesEvent': {
      const action = event.payload?.action || '';
      return `${action === 'opened' ? 'Открыл' : action === 'closed' ? 'Закрыл' : action} issue`;
    }
    case 'PullRequestEvent': {
      const action = event.payload?.action || '';
      return `${action === 'opened' ? 'Открыл' : action === 'closed' ? 'Закрыл' : action === 'merged' ? 'Влил' : action} pull request`;
    }
    case 'WatchEvent':
      return 'Поставил звезду';
    case 'ForkEvent':
      return 'Форкнул репозиторий';
    case 'IssueCommentEvent':
      return 'Прокомментировал issue';
    case 'ReleaseEvent':
      return 'Опубликовал релиз';
    default:
      return `Событие: ${event.type}`;
  }
}

function timeAgo(dateStr: string): string {
  const now = new Date();
  const date = new Date(dateStr);
  const seconds = Math.floor((now.getTime() - date.getTime()) / 1000);

  const intervals: [number, string][] = [
    [31536000, 'г.'],
    [2592000, 'мес.'],
    [86400, 'дн.'],
    [3600, 'ч.'],
    [60, 'мин.'],
  ];

  for (const [secs, label] of intervals) {
    const count = Math.floor(seconds / secs);
    if (count >= 1) return `${count} ${label} назад`;
  }
  return 'только что';
}

export default function EventsList({ events }: Props) {
  if (events.length === 0) {
    return (
      <div className="text-center text-[#8b949e] py-8">
        Нет недавних событий
      </div>
    );
  }

  return (
    <div className="space-y-1">
      {events.map((event) => {
        const { icon } = getEventIcon(event.type);
        return (
          <div
            key={event.id}
            className="flex items-start gap-3 p-3 rounded-lg hover:bg-[#161b22] transition-colors"
          >
            <span className="text-lg flex-shrink-0 mt-0.5">{icon}</span>
            <div className="flex-1 min-w-0">
              <p className="text-sm text-[#c9d1d9]">
                {getEventDescription(event)}
              </p>
              <p className="text-xs text-[#8b949e] mt-0.5 flex items-center gap-2">
                <span className="text-[#58a6ff]">{event.repo.name}</span>
                <span>•</span>
                <span>{timeAgo(event.created_at)}</span>
              </p>
            </div>
          </div>
        );
      })}
    </div>
  );
}
