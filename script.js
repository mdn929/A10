const COOKIE_NAME = "a10_cookie_demo";
const COOKIE_VALUE = "Hello! This cookie was saved by the A10 demo.";
const message = document.getElementById("message");
const cookieOutput = document.getElementById("cookie-value");

function readCookie(name) {
  const prefix = `${name}=`;
  const found = document.cookie
    .split(";")
    .map((cookie) => cookie.trim())
    .find((cookie) => cookie.startsWith(prefix));

  return found ? decodeURIComponent(found.slice(prefix.length)) : null;
}

const savedCookie = readCookie(COOKIE_NAME);

if (savedCookie) {
  message.textContent = "The saved cookie was found:";
  cookieOutput.textContent = savedCookie;
} else {
  const expires = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toUTCString();
  document.cookie = `${COOKIE_NAME}=${encodeURIComponent(COOKIE_VALUE)}; expires=${expires}; path=/; SameSite=Lax`;
  message.textContent = "A cookie has been saved. Reload this page to display it.";
  cookieOutput.textContent = "No saved cookie was present when this page first loaded.";
}
