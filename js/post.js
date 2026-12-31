// ==================== 1. INISIALISASI ====================
const postArticle = document.getElementById("postArticle");
const themeToggle = document.getElementById("themeToggle");
const currentYearEl = document.getElementById("currentYear");

if (currentYearEl) {
  currentYearEl.textContent = new Date().getFullYear();
}

// ==================== 2. DARK / LIGHT MODE ====================
const THEME_KEY = "blog_theme_preference";

function applyTheme(theme, persist = true) {
  const isDark = theme === "dark";
  document.documentElement.classList.toggle("dark", isDark);

  if (themeToggle) {
    themeToggle.textContent = isDark ? "☀️ Terang" : "🌙 Gelap";
  }

  if (persist) localStorage.setItem(THEME_KEY, theme);
}

const savedTheme = localStorage.getItem(THEME_KEY);
const systemDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
applyTheme(savedTheme || (systemDark ? "dark" : "light"), false);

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

// ==================== 4. AMBIL SLUG DARI URL ====================
function getSlugFromUrl() {
  const params = new URLSearchParams(window.location.search);
  return params.get("slug");
}

// ==================== 5. RENDER ARTIKEL ====================
async function renderPost() {
  const slug = getSlugFromUrl();
  const article = ARTICLES.find((a) => a.slug === slug);

  if (!article) {
    document.title = "Artikel tidak ditemukan — Catatan Pamungkas";
    postArticle.innerHTML = `
      <div class="empty-state">
        <h1>Artikel tidak ditemukan</h1>
        <p>Maaf, artikel yang kamu cari tidak tersedia atau sudah dipindahkan.</p>
        <p><a href="index.html">← Kembali ke beranda</a></p>
      </div>
    `;
    return;
  }

  // 1) Artikel lama: pakai content (HTML) langsung
  // 2) Artikel baru: pakai file (.md), fetch lalu parse dengan marked
  let contentHtml = "";

  if (article.content) {
    contentHtml = article.content;
  } else if (article.file) {
    try {
      const res = await fetch(article.file);
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const md = await res.text();
      contentHtml = marked.parse(md);
    } catch (err) {
      contentHtml = `<p>Gagal memuat artikel: ${err.message}</p>`;
    }
  } else {
    contentHtml = "<p>Konten belum tersedia.</p>";
  }

  document.title = `${article.title} — Catatan Pamungkas`;
  const metaDesc = document.querySelector('meta[name="description"]');
  if (metaDesc) metaDesc.setAttribute("content", article.excerpt);

  const readingTime = calculateReadingTime(contentHtml);
  const formattedDate = formatDate(article.date);
  const gambar = article.image || "assets/images/default-cover.jpg";

  postArticle.innerHTML = `
    <header class="post-header">
      <div class="post-meta">
        <span class="post-badge-category">${escapeHtml(article.category)}</span>
        <span>•</span>
        <time datetime="${article.date}">${formattedDate}</time>
        <span>•</span>
        <span>${readingTime}</span>
      </div>

      <h1 class="post-title">${escapeHtml(article.title)}</h1>
      <p class="post-excerpt">${escapeHtml(article.excerpt)}</p>
    </header>

    <figure class="post-cover">
      <img
        src="${escapeHtml(gambar)}"
        alt="${escapeHtml(article.title)}"
        loading="eager"
        onerror="this.onerror=null;this.src='assets/images/default-cover.jpg'"
      />
    </figure>

    <div class="post-content">
      ${contentHtml}
    </div>

    <footer class="post-footer">
      <a href="index.html" class="back-link">
        <span aria-hidden="true">←</span> Kembali ke daftar artikel
      </a>
    </footer>
  `;
}

renderPost();
