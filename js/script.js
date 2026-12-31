/* Dashboard Global Health Statistics
   1. Menu ponsel   2. Grafik interaktif   3. Penanda menu aktif */

const menuButton = document.getElementById("menu");
const nav = document.querySelector("nav");

// Bentuk grafik tiap visualisasi (selain ini: batang horizontal)
const CHART_TYPES = { v1: "columns", v3: "lollipop", v4: "grouped" };

/* ---------- 1. Menu ponsel ---------- */

function setMenu(open) {
  nav.classList.toggle("open", open);
  menuButton.setAttribute("aria-expanded", open);
}

/* ---------- 2. Grafik interaktif ---------- */

// "20,16" -> 20.16 dan "500.716" -> 500716
const toNumber = (text) => Number(text.replace(/\./g, "").replace(",", "."));

function readTable(article) {
  return [...article.querySelectorAll("tbody tr")].map((row) => ({
    name: row.cells[0].textContent.trim(),
    total: row.cells[2].textContent.trim(),
    avg: row.cells[3].textContent.trim(),
  }));
}

// Warnai tertinggi dan terendah
function rank(value, { min, max }) {
  if (value === max) return "max";
  if (value === min) return "min";
  return "";
}

function renderRow(item, label, scale) {
  const value = toNumber(item[scale.metric]);
  return `<div class="row ${rank(value, scale)}">
    <span>${label}</span>
    <span class="track"><i style="width:${scale.size(value)}%"></i></span>
    <span class="value">${item[scale.metric]}</span>
  </div>`;
}

const renderers = {
  bars(data, scale) {
    return [...data]
      .sort((a, b) => toNumber(b[scale.metric]) - toNumber(a[scale.metric]))
      .map((item) => renderRow(item, item.name, scale))
      .join("");
  },

  lollipop(data, scale) {
    return renderers.bars(data, scale);
  },

  columns(data, scale) {
    const columns = data.map((item) => {
      const value = toNumber(item[scale.metric]);
      const info = `${item.name}: ${item[scale.metric]}`;
      return `<i class="${rank(value, scale)}" style="height:${scale.size(value)}%" title="${info}"></i>`;
    });
    const highest = data.find((d) => toNumber(d[scale.metric]) === scale.max);
    const lowest = data.find((d) => toNumber(d[scale.metric]) === scale.min);

    return `<div class="columns">${columns.join("")}</div>
      <div class="axis"><span>${data[0].name}</span><span>${data.at(-1).name}</span></div>
      <p class="hint">Tertinggi ${highest.name} (${highest[scale.metric]}),
        terendah ${lowest.name} (${lowest[scale.metric]}).</p>`;
  },

  // Dikelompokkan per usia; nama di tabel berbentuk "19-35 / Male"
  grouped(data, scale) {
    const ages = [...new Set(data.map((d) => d.name.split(" / ")[0]))].sort(
      (a, b) => parseInt(a) - parseInt(b),
    );
    return ages
      .map((age) => {
        const rows = data
          .filter((d) => d.name.startsWith(`${age} /`))
          .sort((a, b) => a.name.localeCompare(b.name))
          .map((d) => renderRow(d, d.name.split(" / ")[1], scale));
        return `<h5>Usia ${age}</h5>${rows.join("")}`;
      })
      .join("");
  },
};

function createChart(article) {
  const box = article.querySelector(".chart");
  const data = readTable(article);
  const type = CHART_TYPES[article.id] ?? "bars";
  const state = { metric: "total", zoom: false };

  box.classList.add(type);
  box.innerHTML = `
    <div class="tools">
      <button data-metric="total">Jumlah (miliar)</button>
      <button data-metric="avg">Rata-rata</button>
      <button data-zoom>Perbesar selisih</button>
    </div>
    <p class="hint" aria-live="polite"></p>
    <div class="plot"></div>`;

  function draw() {
    const values = data.map((d) => toNumber(d[state.metric]));
    const min = Math.min(...values);
    const max = Math.max(...values);
    const base = state.zoom ? min - (max - min) * 0.15 : 0;
    const scale = {
      metric: state.metric,
      min,
      max,
      size: (value) => ((value - base) / (max - base)) * 100,
    };

    box.querySelector(".plot").innerHTML = renderers[type](data, scale);
    box.querySelector(".hint").textContent = state.zoom
      ? "Sumbu tidak mulai dari nol, sehingga selisih kecil tampak besar."
      : "Skala dari nol. Warna kontras: tertinggi, abu-abu: terendah.";
    box.querySelectorAll("[data-metric]").forEach((button) => {
      button.setAttribute("aria-pressed", button.dataset.metric === state.metric);
    });
    box.querySelector("[data-zoom]").setAttribute("aria-pressed", state.zoom);
  }

  box.addEventListener("click", (event) => {
    const button = event.target.closest("button");
    if (!button) return;
    if (button.dataset.metric) {
      // Pindah ukuran: "Perbesar selisih" ikut dimatikan
      state.metric = button.dataset.metric;
      state.zoom = false;
    } else {
      state.zoom = !state.zoom;
    }
    draw();
  });

  draw();
}

/* ---------- 3. Penanda menu aktif ---------- */

function watchSections() {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach(({ target, isIntersecting }) => {
        nav.querySelector(`a[href="#${target.id}"]`).classList.toggle("on", isIntersecting);
      });
    },
    { rootMargin: "-40% 0px -55% 0px" },
  );
  document.querySelectorAll("section[id]").forEach((section) => observer.observe(section));
}

/* ---------- Mulai ---------- */

menuButton.addEventListener("click", () => setMenu(!nav.classList.contains("open")));
nav.addEventListener("click", () => setMenu(false));
document.querySelectorAll("article").forEach(createChart);
watchSections();

// ===== Mode gelap (pilihan disimpan di browser) =====
const themeButton = document.getElementById("theme");

function setTheme(dark) {
  document.body.classList.toggle("dark", dark);
  themeButton.setAttribute("aria-pressed", dark);
  themeButton.textContent = dark ? "Mode terang" : "Mode gelap";
}

function saveTheme(dark) {
  try {
    localStorage.setItem("theme", dark ? "dark" : "light");
  } catch {
    // penyimpanan diblokir: tema tetap berubah, hanya tidak diingat
  }
}

themeButton.addEventListener("click", () => {
  const dark = !document.body.classList.contains("dark");
  setTheme(dark);
  saveTheme(dark);
});

try {
  setTheme(localStorage.getItem("theme") === "dark");
} catch {
  setTheme(false);
}
