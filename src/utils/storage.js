const KEY = 'quitwin_user';

export function getUser() {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return null;
    return JSON.parse(raw);
  } catch {
    return null;
  }
}

export function saveUser(user) {
  localStorage.setItem(KEY, JSON.stringify(user));
  return user;
}

export function updateUser(patch) {
  const current = getUser() ?? {};
  const next = { ...current, ...patch };
  localStorage.setItem(KEY, JSON.stringify(next));
  return next;
}

export function clearUser() {
  localStorage.removeItem(KEY);
}
