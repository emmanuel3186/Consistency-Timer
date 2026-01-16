const progressBtn = document.getElementById('progressBtn');
const streakSpan = document.querySelector('.streak-number');
const activeDate = document.getElementById('activeDate');
const progressBarFill = document.getElementById('progressBarFill');
const levelText = document.querySelector('.level-text');
const reason = document.getElementById('reason');
const savedReason = document.getElementById('savedReason');
const themeToggle = document.getElementById("themeToggle");
const todayDone=document.getElementById("todayDone");

// HELPERS
function getToday() {
  return new Date().toDateString();
}
function daysBetween(date1, date2) {
  const d1 = new Date(date1);
  const d2 = new Date(date2);
  return Math.floor((d2 - d1) / (1000 * 60 * 60 * 24));
}
const yesterday = new Date(Date.now() - 86400000).toDateString();
function formatDate(streakCount) {
  return streakCount === 1 ? 'day' : 'days';
}
// Load saved values
const today = getToday();
let streakCount = Number(localStorage.getItem('streakCount')) || 0;
let lastActiveDate = localStorage.getItem('lastActiveDate');

// ===== DAY 6 LOGIC: RESET IF DAY WAS MISSED =====
if (lastActiveDate) {
  const gap = daysBetween(lastActiveDate, today);
  if (gap > 1) {
    streakCount = 0;
    localStorage.setItem('streakCount', streakCount);
    localStorage.removeItem('lastActiveDate');
    localStorage.removeItem(`selectedReason-${lastActiveDate}`);
    lastActiveDate = null;
  }
}

//level system
function getLevel(streak)  {
  if (streak >= 30) return {name: 'Locked In', max: 30};
  if (streak >= 15) return {name: 'Consistent', max: 15};
  if (streak >= 7) return {name: 'Builder', max: 7};
  return {name: 'Rookie', max: 7};
};

// Update UI on load
streakSpan.textContent = `🔥 ${streakCount} ${formatDate(streakCount)}`;
if (lastActiveDate) {
  activeDate.textContent = `Last Active: ${lastActiveDate}`;
}
reason.classList.remove("show");
setTimeout(() => {
  reason.style.display = "none";
}, 300);
streakSpan.classList.add("bump");
setTimeout(() => {
  streakSpan.classList.remove("bump");
}, 300);

// Update progress bar
function updateProgressBar() {
  streakSpan.textContent = `🔥 ${streakCount} ${streakCount=== 1 ? 'day' : 'days'}`;
  activeDate.textContent =lastActiveDate ? `Last Active: ${lastActiveDate}` : 'Last Active: -';
  const level = getLevel(streakCount);
  levelText.textContent = `Level: ${level.name}`;
  const progress = Math.min((streakCount / level.max) * 100, 100);
  progressBarFill.style.width = `${progress}%`;
}

// If already clicked today, lock button
if (lastActiveDate === today) {
  progressBtn.disabled = true;
  progressBtn.textContent = "You showed up today ✔";
  todayDone.textContent="✅Today completed";
  const savedReasonText = localStorage.getItem(`selectedReason-${today}`);
  if (savedReasonText) {
    savedReason.textContent = `"${savedReasonText}"`;
  }
}

// Click logic
progressBtn.addEventListener('click', () => {
  if (lastActiveDate === today) return;
  streakCount += 1;
  lastActiveDate = today;

  localStorage.setItem('lastActiveDate', today);
  localStorage.setItem('streakCount', streakCount);
  todayDone.textContent="✅Today completed";
  streakSpan.classList.add("bump");
  progressBtn.disabled = true;
  progressBtn.textContent = "You showed up today ✔";
  reason.style.display = 'block';
  reason.classList.add('show');
  updateProgressBar();
});


reason.addEventListener('change', () => {
 const selectedReason = reason.value.trim();
  if (!selectedReason) return;
  localStorage.setItem(`selectedReason-${getToday()}`, selectedReason);
  savedReason.textContent = `"${selectedReason}"`;
  reason.style.display = 'none';
});

// Load saved theme
const savedTheme = localStorage.getItem("theme");
if (savedTheme === "dark") {
  document.body.classList.add("dark");
  themeToggle.textContent = "☀️";
}

// Toggle theme
themeToggle.addEventListener("click", () => {
  document.body.classList.toggle("dark");

  const isDark = document.body.classList.contains("dark");

  localStorage.setItem("theme", isDark ? "dark" : "light");
  themeToggle.textContent = isDark ? "☀️" : "🌙";
});






