

function showLogin() {
  document.getElementById("loginForm").classList.remove("hidden");
  document.getElementById("signupForm").classList.add("hidden");
  document.getElementById("loginTab").classList.add("active");
  document.getElementById("signupTab").classList.remove("active");
  document.getElementById("message").textContent = "";
}

function showSignup() {
  document.getElementById("signupForm").classList.remove("hidden");
  document.getElementById("loginForm").classList.add("hidden");
  document.getElementById("signupTab").classList.add("active");
  document.getElementById("loginTab").classList.remove("active");
  document.getElementById("message").textContent = "";
}

function togglePassword(id) {
  const password = document.getElementById(id);
  password.type = password.type === "password" ? "text" : "password";
}

// Signup
const signupForm = document.getElementById("signupForm");

if (signupForm) {
  signupForm.addEventListener("submit", function(e) {
    e.preventDefault();

    const name = document.getElementById("signupName").value.trim();
    const email = document.getElementById("signupEmail").value.trim();
    const password = document.getElementById("signupPassword").value;

    if (password.length < 6) {
      document.getElementById("message").textContent =
        "Password must contain at least 6 characters.";
      return;
    }

    localStorage.setItem("cravekartUser", JSON.stringify({
      name: name,
      email: email,
      password: password
    }));

    showLogin();
    document.getElementById("message").textContent =
      "Account created! Please Login.";
  });
}

// Login
const loginForm = document.getElementById("loginForm");

if (loginForm) {
  loginForm.addEventListener("submit", function(e) {
    e.preventDefault();

    const email = document.getElementById("loginEmail").value.trim();
    const password = document.getElementById("loginPassword").value;

    const savedUser = JSON.parse(localStorage.getItem("cravekartUser"));

    if (savedUser && savedUser.email === email &&
        savedUser.password === password) {

      localStorage.setItem("cravekartLoggedIn", "true");
      window.location.href = "index.html";

    } else {
      document.getElementById("message").textContent =
        "Invalid email or password.";
    }
  });
}

// Logout
function logout() {
  localStorage.removeItem("cravekartLoggedIn");
  window.location.href = "login.html";
}

// Home page user display
const logoutButton = document.getElementById("logoutButton");

if (logoutButton) {
  const loggedIn = localStorage.getItem("cravekartLoggedIn");

  logoutButton.style.display = loggedIn === "true" ? "inline-block" : "none";
}

