const AUTH_KEY = "isLoggedIn";

export function loggedIn() {
  localStorage.setItem(AUTH_KEY, "true");
}

export function loggedOut() {
  localStorage.removeItem(AUTH_KEY);
}

export function isLoggedIn() {
  return localStorage.getItem(AUTH_KEY) === "true";
}
