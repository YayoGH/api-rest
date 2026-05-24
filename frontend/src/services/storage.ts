const TOKEN_KEY = 'taskmanager.token';
const USER_KEY = 'taskmanager.user';

export function getStoredToken() {
  return window.localStorage.getItem(TOKEN_KEY);
}

export function setStoredSession(token: string, user: string) {
  window.localStorage.setItem(TOKEN_KEY, token);
  window.localStorage.setItem(USER_KEY, user);
}

export function clearStoredSession() {
  window.localStorage.removeItem(TOKEN_KEY);
  window.localStorage.removeItem(USER_KEY);
}

export function getStoredUser() {
  return window.localStorage.getItem(USER_KEY);
}
