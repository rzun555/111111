import { GitHubUser, GitHubRepo, GitHubEvent } from '../types';

const BASE_URL = 'https://api.github.com';

export async function fetchUser(username: string): Promise<GitHubUser> {
  const res = await fetch(`${BASE_URL}/users/${username}`);
  if (!res.ok) {
    if (res.status === 404) throw new Error('Пользователь не найден');
    throw new Error('Ошибка при загрузке профиля');
  }
  return res.json();
}

export async function fetchRepos(username: string): Promise<GitHubRepo[]> {
  const res = await fetch(
    `${BASE_URL}/users/${username}/repos?sort=updated&per_page=30`
  );
  if (!res.ok) throw new Error('Ошибка при загрузке репозиториев');
  return res.json();
}

export async function fetchEvents(username: string): Promise<GitHubEvent[]> {
  const res = await fetch(
    `${BASE_URL}/users/${username}/events?per_page=15`
  );
  if (!res.ok) throw new Error('Ошибка при загрузке событий');
  return res.json();
}
