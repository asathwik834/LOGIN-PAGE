// Elements
const loginForm = document.getElementById('login-form');
const signupForm = document.getElementById('signup-form');

const showSignupLink = document.getElementById('show-signup');
const showLoginLink = document.getElementById('show-login');

const loginError = document.getElementById('error-message');
const signupError = document.getElementById('signup-error-message');

// Switch to Signup form
showSignupLink.addEventListener('click', () => {
  loginForm.style.display = 'none';
  signupForm.style.display = 'flex';
  clearErrors();
});

// Switch to Login form
showLoginLink.addEventListener('click', () => {
  signupForm.style.display = 'none';
  loginForm.style.display = 'flex';
  clearErrors();
});

// Clear error messages
function clearErrors() {
  loginError.style.display = 'none';
  loginError.textContent = '';
  signupError.style.display = 'none';
  signupError.textContent = '';
}

// Login form validation and submission
loginForm.addEventListener('submit', (e) => {
  e.preventDefault();

  const username = document.getElementById('login-username').value.trim();
  const password = document.getElementById('login-password').value.trim();

  if (!username || !password) {
    loginError.textContent = 'Please enter both username/email and password.';
    loginError.style.display = 'block';
    return;
  }

  loginError.style.display = 'none';

  // Normally here you would submit form to server or redirect
  alert(`Logging in with Username/Email: ${username}`);
  // Example redirect:
  // window.location.href = "pages/dashboard.html";
});

// Signup form validation and submission
signupForm.addEventListener('submit', (e) => {
  e.preventDefault();

  const fullname = document.getElementById('signup-fullname').value.trim();
  const email = document.getElementById('signup-email').value.trim();
  const username = document.getElementById('signup-username').value.trim();
  const password = document.getElementById('signup-password').value;
  const confirmPassword = document.getElementById('signup-confirm-password').value;

  if (!fullname || !email || !username || !password || !confirmPassword) {
    signupError.textContent = 'Please fill out all fields.';
    signupError.style.display = 'block';
    return;
  }

  if (password !== confirmPassword) {
    signupError.textContent = 'Passwords do not match. Please try again.';
    signupError.style.display = 'block';
    return;
  }

  signupError.style.display = 'none';

  // Normally here you would submit form to server or redirect
  alert(`Signing up with:\nName: ${fullname}\nEmail: ${email}\nUsername: ${username}`);
  // Example redirect:
  // window.location.href = "pages/dashboard.html";
});
