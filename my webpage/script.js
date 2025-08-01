// Toggle Forms
function showLogin() {
  document.getElementById("loginForm").classList.remove("hidden");
  document.getElementById("signupForm").classList.add("hidden");
  document.getElementById("loginBtn").classList.add("active");
  document.getElementById("signupBtn").classList.remove("active");
  clearFeedback();
}

function showSignup() {
  document.getElementById("loginForm").classList.add("hidden");
  document.getElementById("signupForm").classList.remove("hidden");
  document.getElementById("signupBtn").classList.add("active");
  document.getElementById("loginBtn").classList.remove("active");
  clearFeedback();
}

// Login Form Validation
function handleLogin(event) {
  event.preventDefault();
  const email = document.getElementById("loginEmail").value.trim();
  const password = document.getElementById("loginPassword").value.trim();

  if (!email || !password) {
    return showFeedback("All fields are required.");
  }

  // Simulate login
  showFeedback("Login successful! ✅", true);
}

// Signup Form Validation
function handleSignup(event) {
  event.preventDefault();

  const name = document.getElementById("signupName").value.trim();
  const email = document.getElementById("signupEmail").value.trim();
  const password = document.getElementById("signupPassword").value;
  const confirm = document.getElementById("confirmPassword").value;

  if (!name || !email || !password || !confirm) {
    return showFeedback("Please fill in all fields.");
  }

  if (password.length < 6) {
    return showFeedback("Password must be at least 6 characters.");
  }

  if (password !== confirm) {
    return showFeedback("Passwords do not match.");
  }

  // Simulate signup
  showFeedback("Signup successful! ✅", true);
}

function showFeedback(msg, success = false) {
  const feedback = document.getElementById("feedback");
  feedback.textContent = msg;
  feedback.style.color = success ? "green" : "#e84118";
}

function clearFeedback() {
  document.getElementById("feedback").textContent = "";
}

// Set default to login
window.onload = showLogin;
