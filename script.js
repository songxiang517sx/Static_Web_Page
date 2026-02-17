const clockEl = document.querySelector("#clock");
const canvas = document.querySelector("#matrix-bg");
const ctx = canvas.getContext("2d");

function updateClock() {
  const now = new Date();
  const format = now.toLocaleString("zh-CN", {
    hour12: false,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
  });
  clockEl.textContent = `TIME: ${format}`;
}

updateClock();
setInterval(updateClock, 1000);

let width = 0;
let height = 0;
let columns = 0;
let drops = [];
const chars = "01abcdef#$%&*+-<>/=;:".split("");

function resizeCanvas() {
  width = window.innerWidth;
  height = window.innerHeight;
  canvas.width = width;
  canvas.height = height;
  columns = Math.floor(width / 18);
  drops = Array.from({ length: columns }, () => Math.random() * -40);
}

function drawMatrix() {
  ctx.fillStyle = "rgba(5, 7, 6, 0.08)";
  ctx.fillRect(0, 0, width, height);
  ctx.fillStyle = "#7dff9e";
  ctx.font = "16px monospace";

  for (let i = 0; i < columns; i += 1) {
    const text = chars[Math.floor(Math.random() * chars.length)];
    const x = i * 18;
    const y = drops[i] * 18;
    ctx.fillText(text, x, y);

    if (y > height && Math.random() > 0.98) {
      drops[i] = 0;
    }
    drops[i] += 0.55;
  }
}

resizeCanvas();
window.addEventListener("resize", resizeCanvas);
setInterval(drawMatrix, 50);
