const SERVER_IP = "139.162.3.97";
const SERVER_PORT = "1027";

function toggleMenu() {
  document.getElementById("menu").classList.toggle("active");
  document.getElementById("overlay").classList.toggle("active");
}

function closeMenu() {
  document.getElementById("menu").classList.remove("active");
  document.getElementById("overlay").classList.remove("active");
}

function showSection(id) {
  document.querySelectorAll(".section").forEach(sec => {
    sec.classList.remove("active");
  });
  document.getElementById(id).classList.add("active");
  closeMenu();
}

function copyIP() {
  navigator.clipboard.writeText(`${SERVER_IP}:${SERVER_PORT}`);
  alert("IP Copied!");
}

function typeLog(msg) {
  const consoleBox = document.getElementById("console");
  const line = document.createElement("div");
  consoleBox.appendChild(line);

  const time = new Date().toLocaleTimeString();
  const text = `[${time}] ${msg}`;

  let i = 0;
  function typing() {
    if (i < text.length) {
      line.textContent += text.charAt(i);
      i++;
      setTimeout(typing, 10);
    }
  }
  typing();
}

function updatePlayers(list, online, max) {
  const playerText = document.getElementById("players");

  if (!list || list.length === 0) {
    playerText.textContent = `${online} / ${max}`;
  } else {
    playerText.textContent = `${online} / ${max} → ${list.join(", ")}`;
  }
}

async function checkStatus() {
  const status = document.getElementById("status");

  try {
    const res = await fetch(`https://api.mcsrvstat.us/2/${SERVER_IP}:${SERVER_PORT}`);
    const data = await res.json();

    if (data.online) {
      status.textContent = "ONLINE";
      status.className = "online";

      const online = data.players?.online || 0;
      const max = data.players?.max || 0;
      const list = data.players?.list || [];

      updatePlayers(list, online, max);
      typeLog(`Server Refresh → ${online}/${max} players`);

    } else {
      status.textContent = "OFFLINE";
      status.className = "offline";
      typeLog("Server is offline");
    }

  } catch {
    status.textContent = "ERROR";
    status.className = "offline";
    typeLog("Error fetching server");
  }
}

checkStatus();
setInterval(checkStatus, 10000);

const canvas = document.getElementById("matrix");
const ctx = canvas.getContext("2d");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

const letters = "101010101010101010101010";
const fontSize = 14;
const columns = canvas.width / fontSize;

const drops = [];

for (let i = 0; i < columns; i++) {
  drops[i] = Math.random() * canvas.height;
}

function drawMatrix() {
  ctx.fillStyle = "rgba(2, 6, 23, 0.15)";
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  ctx.fillStyle = "#22c55e"; // green
  ctx.font = fontSize + "px monospace";

  for (let i = 0; i < drops.length; i++) {
    const text = letters.charAt(Math.floor(Math.random() * letters.length));
    ctx.fillText(text, i * fontSize, drops[i]);

    if (drops[i] > canvas.height && Math.random() > 0.975) {
      drops[i] = 0;
    }

    drops[i] += fontSize;
  }
}

setInterval(drawMatrix, 50);

// Resize fix
window.addEventListener("resize", () => {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
});