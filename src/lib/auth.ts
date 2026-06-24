const GITHUB_CLIENT_ID = 'Ov23liv3Bw0oWOjkPpwZ';
function getRedirectUri(): string {
  if (typeof window !== 'undefined' && window.location.origin && window.location.origin !== 'null') {
    return `${window.location.origin}/callback`;
  }
  // 生产环境
  return 'https://xiaoxin-ayw.pages.dev/callback';
}

export interface User {
  login: string;
  avatar_url: string;
  name: string;
  email: string;
}

export function getLoginUrl(): string {
  const params = new URLSearchParams({
    client_id: GITHUB_CLIENT_ID,
    redirect_uri: getRedirectUri(),
    scope: 'read:user',
  });
  return `https://github.com/login/oauth/authorize?${params}`;
}

export async function exchangeCodeForToken(code: string): Promise<string | null> {
  try {
    const res = await fetch('https://github.com/login/oauth/access_token', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify({
        client_id: GITHUB_CLIENT_ID,
        client_secret: 'faabaa652619022bf33169d4e408780f36f1318d',
        code,
        redirect_uri: getRedirectUri(),
      }),
    });
    const data = await res.json();
    return data.access_token || null;
  } catch {
    return null;
  }
}

export async function getUserInfo(token: string): Promise<User | null> {
  try {
    const res = await fetch('https://api.github.com/user', {
      headers: { Authorization: `Bearer ${token}` },
    });
    if (!res.ok) return null;
    return await res.json();
  } catch {
    return null;
  }
}

export function saveSession(token: string, user: User) {
  localStorage.setItem('gh_token', token);
  localStorage.setItem('gh_user', JSON.stringify(user));
}

export function getSession(): { token: string; user: User } | null {
  if (typeof window === 'undefined') return null;
  const token = localStorage.getItem('gh_token');
  const userStr = localStorage.getItem('gh_user');
  if (!token || !userStr) return null;
  try {
    return { token, user: JSON.parse(userStr) };
  } catch {
    return null;
  }
}

export function logout() {
  localStorage.removeItem('gh_token');
  localStorage.removeItem('gh_user');
  window.location.href = '/';
}
