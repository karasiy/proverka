const themeToggleBtn = document.getElementById("theme-toggle");
const themeIcon = document.getElementById("theme-icon");
const themeText = document.getElementById("theme-text");

const sunIconHTML = `<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/></svg>`;
const moonIconHTML = `<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/></svg>`;
function updateThemeUI(isDark) {
  if (isDark) {
    themeToggleBtn.innerHTML = sunIconHTML + " <span>Светлая тема</span>";
  } else {
    themeToggleBtn.innerHTML = moonIconHTML + " <span>Тёмная тема</span>";
  }
}

const savedTheme = localStorage.getItem("theme");
if (savedTheme === "true") {
  document.body.classList.add("dark-theme");
  updateThemeUI(true);
} else {
  updateThemeUI(false);
}

themeToggleBtn.addEventListener("click", () => {
  document.body.classList.toggle("dark-theme");

  const isDarkNow = document.body.classList.contains("dark-theme");

  localStorage.setItem("theme", isDarkNow);

  updateThemeUI(isDarkNow);
});

const itTerms = [
  "API (Application Programming Interface) — интерфейс программирования приложений, который позволяет разным программам общаться друг с другом.",
  "Компиляция — процесс перевода текста программы на языке высокого уровня в машинный код, понятный процессору.",
  "Git commit — фиксация изменений в системе контроля версий. Своего рода «сохранение» игрового прогресса в коде.",
  "IP-адрес — уникальный сетевой адрес узла в компьютерной сети, построенной на основе протокола IP.",
  "DNS (Domain Name System) — система доменных имен, которая переводит понятные человеку адреса сайтов (google.com) в IP-адреса компьютеров.",
  "IDE (Integrated Development Environment) — комплекс программных средств, используемый программистами для разработки программного обеспечения (например, VS Code, PyCharm).",
  "Фронтенд (Frontend) — разработка пользовательского интерфейса и функций, которые работают на стороне клиента (в браузере).",
  "Бэкенд (Backend) — программно-аппаратная часть сервиса, работающая на сервере и скрытая от глаз пользователя.",
  "Репозиторий — место, где хранятся и поддерживаются какие-либо данные. Чаще всего — хранилище вашего кода на GitHub.",
  "База данных (БД) — организованная структура, предназначенная для хранения, изменения и обработки больших объемов взаимосвязанной информации.",
  "ANON VPN - лучше не покупайте",
];

const termDisplay = document.getElementById("term-display");
const nextTermBtn = document.getElementById("next-term-btn");

let lastIndex = -1;

function showRandomTerm() {
  let randomIndex;
  do {
    randomIndex = Math.floor(Math.random() * itTerms.length);
  } while (randomIndex === lastIndex);

  lastIndex = randomIndex;

  termDisplay.textContent = itTerms[randomIndex];
}
nextTermBtn.addEventListener("click", showRandomTerm);
