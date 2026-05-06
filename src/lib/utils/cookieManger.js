
export function setCookie(name, value) {
    localStorage.setItem(name, value);
}

export function getCookie(name) {
   return localStorage.getItem(name);
}

export function clearCookie(name) {
    localStorage.removeItem(name);
}