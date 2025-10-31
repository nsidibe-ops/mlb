<script>
document.addEventListener("DOMContentLoaded", () => {
  document.getElementById("header").innerHTML = `
    <header class="sticky top-0 z-50 bg-navy shadow-xl">
      <nav class="container mx-auto px-4 py-3 flex flex-wrap items-center justify-between">
        <a href="index.html" class="flex items-center space-x-2">
          <img src="https://a.espncdn.com/i/teamlogos/mlb/500/mlb.png" alt="MLB Fan Coach" class="h-10 w-10">
          <span class="text-2xl font-bold text-red">MLB Fan Coach</span>
        </a>
        <button id="mobileMenuBtn" class="md:hidden text-white">
          <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16"/></svg>
        </button>
        <ul id="navList" class="hidden md:flex space-x-6 text-lg">
          <li><a href="index.html" class="nav-link">Home</a></li>
          <li><a href="teams.html" class="nav-link">Teams</a></li>
          <li><a href="players.html" class="nav-link">Players</a></li>
          <li><a href="coachs-corner.html" class="nav-link">Coach’s Corner</a></li>
          <li><a href="community.html" class="nav-link">Community</a></li>
          <li><a href="predictions.html" class="nav-link">Predictions</a></li>
          <li><a href="media.html" class="nav-link">Media</a></li>
          <li><a href="profile.html" class="nav-link">Profile</a></li>
          <li><a href="admin.html" class="nav-link hidden" id="adminLink">Admin</a></li>
        </ul>
        <div class="flex items-center space-x-3">
          <button id="themeToggle" class="p-2 rounded bg-gray-700 hover:bg-red">Dark Mode</button>
          <a href="login.html" id="loginBtn" class="bg-red px-4 py-2 rounded">Login</a>
          <a href="register.html" id="registerBtn" class="bg-red px-4 py-2 rounded">Register</a>
          <button id="logoutBtn" class="bg-red px-4 py-2 rounded hidden">Logout</button>
        </div>
      </nav>
    </header>
  `;

  document.getElementById("mobileMenuBtn")?.addEventListener("click", () => {
    document.getElementById("navList").classList.toggle("hidden");
  });

  const saved = localStorage.getItem("theme");
  if (saved === "light") document.documentElement.classList.remove("dark");
  document.getElementById("themeToggle").textContent = saved === "light" ? "Dark Mode" : "Light Mode";
  document.getElementById("themeToggle").addEventListener("click", () => {
    document.documentElement.classList.toggle("dark");
    const mode = document.documentElement.classList.contains("dark") ? "dark" : "light";
    localStorage.setItem("theme", mode);
    document.getElementById("themeToggle").textContent = mode === "light" ? "Dark Mode" : "Light Mode";
  });

  const user = JSON.parse(localStorage.getItem("user"));
  if (user) {
    document.getElementById("loginBtn").classList.add("hidden");
    document.getElementById("registerBtn").classList.add("hidden");
    document.getElementById("logoutBtn").classList.remove("hidden");
    if (user.role === "admin") document.getElementById("adminLink").classList.remove("hidden");
  }
  document.getElementById("logoutBtn")?.addEventListener("click", () => {
    localStorage.removeItem("user");
    window.location.href = "index.html";
  });
});
</script>