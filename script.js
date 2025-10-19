// === CONFIGURAÇÃO DE LOGIN ===
const PLAIN_PASSWORD = "sol.dg"; // 🔑 troque aqui a senha
const STORAGE_KEY = "present_auth_ok_v1";

// === LOGIN FUNÇÕES ===
function showLoginOverlay() {
  document.getElementById("login-overlay").style.display = "flex";
}

function hideLoginOverlay() {
  document.getElementById("login-overlay").style.display = "none";
}

function checkRemembered() {
  return localStorage.getItem(STORAGE_KEY) === "1";
}

function attemptLogin(password, remember) {
  const feedback = document.getElementById("login-feedback");
  if (password === PLAIN_PASSWORD) {
    feedback.textContent = "Senha correta! ❤️";
    feedback.style.color = "#ccffcc";
    if (remember) localStorage.setItem(STORAGE_KEY, "1");
    setTimeout(() => {
      hideLoginOverlay();
      startApp();
    }, 600);
  } else {
    feedback.textContent = "Senha incorreta 😔";
    feedback.style.color = "#ffcccc";
  }
}

// === CORAÇÕES ===
function createHeart() {
  const heart = document.createElement("div");
  heart.classList.add("heart");
  heart.style.left = `${Math.random() * 100}vw`;
  heart.style.animationDuration = `${4 + Math.random() * 3}s`;
  document.getElementById("hearts-container").appendChild(heart);
  setTimeout(() => heart.remove(), 7000);
}
function startHearts() {
  setInterval(createHeart, 300);
}

// === CONTADOR ===
function iniciarContador() {
  const inicio = new Date("2025-08-28T00:00:00"); // data do namoro
  function format(n) {
    return n < 10 ? `0${n}` : n;
  }
  function atualizar() {
    const agora = new Date();
    const diff = agora - inicio;
    const dias = Math.floor(diff / (1000 * 60 * 60 * 24));
    const horas = Math.floor((diff / (1000 * 60 * 60)) % 24);
    const minutos = Math.floor((diff / (1000 * 60)) % 60);
    const segundos = Math.floor((diff / 1000) % 60);

    document.getElementById("days").textContent = format(dias);
    document.getElementById("hours").textContent = format(horas);
    document.getElementById("minutes").textContent = format(minutos);
    document.getElementById("seconds").textContent = format(segundos);
  }
  atualizar();
  setInterval(atualizar, 1000);
}

// === INICIAR SITE ===
function startApp() {
  const intro = document.getElementById("intro");
  const main = document.getElementById("main-content");
  const welcome = document.getElementById("welcome-message");

  intro.style.display = "none";
  welcome.style.display = "flex";
  welcome.style.justifyContent = "center";
  welcome.style.alignItems = "center";
  welcome.style.height = "100vh";

  setTimeout(() => {
    welcome.style.display = "none";
    main.style.display = "block";
    iniciarContador();
    startHearts();

    const music = document.getElementById("music");
    if (music) {
      music.volume = 0.3;
      music.play().catch(() => {
        console.log("Clique na tela para iniciar a música 🎶");
      });
    }
  }, 3000);
}

// === EVENTOS ===
window.addEventListener("load", () => {
  const loginBtn = document.getElementById("login-btn");
  const pwInput = document.getElementById("password-input");
  const rememberCheckbox = document.getElementById("remember-checkbox");

  if (checkRemembered()) {
    hideLoginOverlay();
    startApp();
    return;
  }
  showLoginOverlay();

  loginBtn.addEventListener("click", () => {
    attemptLogin(pwInput.value, rememberCheckbox.checked);
    pwInput.value = "";
  });

  pwInput.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
      attemptLogin(pwInput.value, rememberCheckbox.checked);
      pwInput.value = "";
    }
  });

  // Tocar música após interação
  document.body.addEventListener("click", function oneTapStart() {
    const music = document.getElementById("music");
    if (music) music.play().catch(() => {});
    document.body.removeEventListener("click", oneTapStart);
  });
});
