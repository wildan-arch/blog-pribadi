// ==================== 1. INISIALISASI ELEMEN DOM ====================
const articleFeed = document.getElementById("articleFeed");
const searchInput = document.getElementById("searchInput");
const categoryButtons = document.querySelectorAll(".filter-btn");
const themeToggle = document.getElementById("themeToggle");
const currentYearEl = document.getElementById("currentYear");
const articleCountEl = document.getElementById("articleCount");

// State aktif untuk filter dan pencarian
let activeCategory = "Semua";
let searchQuery = "";

// Tampilkan tahun berjalan otomatis di footer
if (currentYearEl) {
  currentYearEl.textContent = new Date().getFullYear();
}

// ==================== 2. DARK / LIGHT MODE ====================
// variables.css memakai class ".dark" di <html>, bukan atribut data-theme.
const THEME_KEY = "blog_theme_preference";

function applyTheme(theme, persist = true) {
  const isDark = theme === "dark";
  document.documentElement.classList.toggle("dark", isDark);

  if (themeToggle) {
    themeToggle.innerHTML = `
      <i data-lucide="${isDark ? "sun" : "moon"}"></i>
     
    `;
    lucide.createIcons();
  }

  if (persist) {
    localStorage.setItem(THEME_KEY, theme);
  }
}

// Tentukan tema awal: localStorage → preferensi sistem → light
const savedTheme = localStorage.getItem(THEME_KEY);
const systemDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
const initialTheme = savedTheme || (systemDark ? "dark" : "light");
applyTheme(initialTheme, false);

themeToggle?.addEventListener("click", () => {
  const isDark = document.documentElement.classList.contains("dark");
  applyTheme(isDark ? "light" : "dark");
});

// ==================== 3. UTILITAS ====================
function escapeHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function calculateReadingTime(htmlContent) {
  if (!htmlContent) {
    // Artikel yang kontennya di file .md belum di-fetch di halaman daftar
    return "± 3 menit baca"; // atau "1 menit baca", terserah
  }

  const plainText = htmlContent
    .replace(/<script[\s\S]*?<\/script>/gi, " ")
    .replace(/<style[\s\S]*?<\/style>/gi, " ")
    .replace(/<[^>]*>/g, " ")
    .trim();

  const wordCount = plainText.split(/\s+/).filter(Boolean).length;
  const minutes = Math.max(1, Math.ceil(wordCount / 200));
  return `${minutes} menit baca`;
}
function formatDate(dateString) {
  return new Date(dateString).toLocaleDateString("id-ID", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

// ==================== 4. RENDER DAFTAR ARTIKEL ====================
function renderArticles() {
  if (!articleFeed) return;

  // Filter berdasarkan kategori dan kata kunci pencarian judul
  const filteredArticles = ARTICLES.filter((article) => {
    const matchCategory =
      activeCategory === "Semua" || article.category === activeCategory;
    const matchSearch = article.title
      .toLowerCase()
      .includes(searchQuery.toLowerCase());
    return matchCategory && matchSearch;
  });

  // Update jumlah artikel
  if (articleCountEl) {
    articleCountEl.textContent = `${filteredArticles.length} artikel`;
  }

  // Jika tidak ada hasil yang cocok
  if (filteredArticles.length === 0) {
    articleFeed.innerHTML = `
      <div class="empty-state">
        <p>
          Tidak ada artikel untuk kategori
          <strong>${escapeHtml(activeCategory)}</strong>
          ${
            searchQuery
              ? `dengan kata kunci <strong>${escapeHtml(searchQuery)}</strong>`
              : ""
          }.
        </p>
      </div>
    `;
    return;
  }

  // Ubah array objek menjadi elemen HTML <article>
  articleFeed.innerHTML = filteredArticles
    .map((article) => {
      const readingTime = calculateReadingTime(article.content);
      const formattedDate = formatDate(article.date);
      const gambar = article.image || "assets/images/default-cover.jpg";

      return `
      <article class="article-card">
        <div class="article-body">
          <div class="article-meta">
            <span class="badge-category">${escapeHtml(article.category)}</span>
            <time datetime="${article.date}">${formattedDate}</time>
            <span>•</span>
            <span>${readingTime}</span>
          </div>
          <h2 class="article-title">
            <a href="post.html?slug=${encodeURIComponent(article.slug)}">${escapeHtml(article.title)}</a>
          </h2>
          <p class="article-excerpt">${escapeHtml(article.excerpt)}</p>
        </div>

        <div class="article-thumb">
          <img
            src="${escapeHtml(gambar)}"
            alt="${escapeHtml(article.title)}"
            loading="lazy"
            onerror="this.onerror=null;this.src='assets/images/default-cover.jpg'"
          />
        </div>
      </article>
    `;
    })
    .join("");
}

// ==================== 5. EVENT LISTENER FILTER & PENCARIAN ====================
let searchTimer;
searchInput?.addEventListener("input", (event) => {
  clearTimeout(searchTimer);
  const value = event.target.value.trim();
  searchTimer = setTimeout(() => {
    searchQuery = value;
    renderArticles();
  }, 150);
});

categoryButtons.forEach((button) => {
  button.addEventListener("click", () => {
    // Pindahkan class 'active' dan aria-pressed ke tombol yang baru diklik
    categoryButtons.forEach((btn) => {
      btn.classList.remove("active");
      btn.setAttribute("aria-pressed", "false");
    });
    button.classList.add("active");
    button.setAttribute("aria-pressed", "true");

    activeCategory = button.dataset.category;
    renderArticles();
  });
});

// ==================== 6. JALANKAN RENDER PERTAMA ====================
renderArticles();

// FUNGSI TOGLE NAVIGASI
const hamburgerBtn = document.querySelector(".hamburger-menu");
const navList = document.querySelector("#nav-list");

if (hamburgerBtn && navList) {
  hamburgerBtn.addEventListener("click", () => {
    const isOpen = navList.classList.toggle("open");
    hamburgerBtn.setAttribute("aria-expanded", isOpen);
    console.log("aku di klik");
  });

  navList.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navList.classList.remove("open");
      hamburgerBtn.setAttribute("aria-expanded", "false");
    });
  });
}
