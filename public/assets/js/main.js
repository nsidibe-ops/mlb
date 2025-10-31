const API_BASE = '/api';
let currentUser = JSON.parse(localStorage.getItem("user")) || null;

async function fetchLiveScores() {
  try {
    const res = await fetch(`${API_BASE}/scores`);
    const data = await res.json();
    const el = document.getElementById('tickerContent');
    if (el && data.length) {
      el.textContent = data.map(g => 
        `${g.AwayTeam} ${g.AwayScore || 0}-${g.HomeScore || 0} ${g.HomeTeam} (${g.Status})`
      ).join(' | ');
    }
  } catch (err) { console.error(err); }
}

async function fetchTeams() {
  try {
    const res = await fetch(`${API_BASE}/teams`);
    const teams = await res.json();
    const grid = document.getElementById('teamsGrid');
    if (grid) {
      grid.innerHTML = teams.map(t => `
        <div class="card text-center cursor-pointer" onclick="alert('Team: ${t.Name}')">
          <img src="${t.WikipediaLogoUrl}" alt="${t.Name}" class="h-20 mx-auto mb-2">
          <h3 class="font-bold">${t.City} ${t.Name}</h3>
          <p>${t.Wins}-${t.Losses}</p>
        </div>
      `).join('');
    }
  } catch (err) { console.error(err); }
}

document.addEventListener("DOMContentLoaded", () => {
  if (document.getElementById('tickerContent')) fetchLiveScores();
  if (document.getElementById('teamsGrid')) fetchTeams();
});