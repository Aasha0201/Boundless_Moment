// Email validation regex (basic)
function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

// Login handler
document.getElementById("loginForm").addEventListener("submit", function (e) {
  e.preventDefault();

  const email = document.getElementById("email").value.trim();
  const secureKey = document.getElementById("secureKey").value.trim();

  if (!email || !secureKey) {
    alert("Please fill in all fields.");
    return;
  }

  if (!isValidEmail(email)) {
    alert("Please enter a valid email address.");
    return;
  }

  // ✅ Any valid email + password will be accepted
  alert(`Login successful! Welcome, ${email}. Redirecting to homepage…`);
  window.location.href = "home.html"; // Redirect to homepage
});

// Forgot password handler
document.getElementById("forgotPassword").addEventListener("click", function (e) {
  e.preventDefault();
  alert("Password reset link sent to your registered email (demo).");
});
