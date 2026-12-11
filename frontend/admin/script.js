const API_BASE = "http://127.0.0.1:8080";

const loginForm = document.querySelector("#loginForm");
const usernameInput = document.querySelector("#username");
const passwordInput = document.querySelector("#password");
const togglePassword = document.querySelector("#togglePassword");
const loginMessage = document.querySelector("#loginMessage");
const loginButton = document.querySelector("#loginButton");

let csrfToken = "";

async function getCsrfToken() {
  const response = await fetch(`${API_BASE}/api/admin/csrf`, {
    method: "GET",
    credentials: "include",
  });

  if (!response.ok) {
    throw new Error("Unable to establish a secure connection.");
  }

  const data = await response.json();
  csrfToken = data.token;

  return csrfToken;
}

// Show or hide password
togglePassword.addEventListener("click", () => {
  const isPassword = passwordInput.type === "password";

  passwordInput.type = isPassword ? "text" : "password";
  togglePassword.textContent = isPassword ? "HIDE" : "SHOW";
});

// Admin login
loginForm.addEventListener("submit", async (event) => {
  event.preventDefault();

  loginMessage.textContent = "";

  const username = usernameInput.value.trim();
  const password = passwordInput.value;

  if (!username || !password) {
    loginMessage.textContent = "Please enter your username and password.";
    return;
  }

  loginButton.disabled = true;
  loginButton.querySelector("span:first-child").textContent = "Signing in...";

  try {
    await getCsrfToken();

    const response = await fetch(`${API_BASE}/api/admin/login`, {
      method: "POST",
      credentials: "include",
      headers: {
        "Content-Type": "application/json",
        "X-XSRF-TOKEN": csrfToken,
      },
      body: JSON.stringify({
        username,
        password,
      }),
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(
        response.status === 401
          ? "Incorrect username or password."
          : data.message || "Login failed. Please try again.",
      );
    }

    window.location.href = "dashboard.html";
  } catch (error) {
    loginMessage.textContent =
      error.message || "Something went wrong. Please try again.";
  } finally {
    loginButton.disabled = false;
    loginButton.querySelector("span:first-child").textContent = "Sign In";
  }
});
