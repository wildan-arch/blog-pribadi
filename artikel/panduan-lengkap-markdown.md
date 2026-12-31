# Panduan Lengkap Menggunakan Markdown (`.md`) dengan Baik dan Benar

Markdown adalah bahasa _markup_ ringan yang digunakan untuk memformat teks biasa menjadi dokumen terstruktur (HTML) menggunakan simbol sederhana. Dibandingkan menulis tag HTML seperti `<p>`, `<h2>`, atau `<ul>` secara manual, Markdown jauh lebih cepat dibaca, ditulis, dan dirawat.

---

## 1. Cara Membuat File Markdown

1. Buka folder proyekmu di **VS Code**.
2. Buat file baru dengan ekstensi **`.md`** (contoh: `panduan-lengkap-markdown.md`).
3. Gunakan huruf kecil dan tanda hubung (`-`) sebagai pengganti spasi agar rapi saat dipakai di URL blog.
4. Untuk melihat hasil tampilannya secara langsung di VS Code, tekan <kbd>Ctrl</kbd> + <kbd>Shift</kbd> + <kbd>V</kbd>.

---

## 2. Sintaks Dasar yang Wajib Dikuasai

### Heading (Judul & Subjudul)

Gunakan tanda pagar (`#`) diikuti **1 spasi**:

- `# Judul Utama` → menjadi `<h1>` (cukup 1 kali per halaman)
- `## Subjudul` → menjadi `<h2>`
- `### Sub-subjudul` → menjadi `<h3>`

### Paragraf & Format Teks

Untuk membuat paragraf baru, tekan **Enter 2 kali** (berikan 1 baris kosong). Untuk menekankan kata:

- **Teks tebal** ditulis dengan `**teks tebal**`
- _Teks miring_ ditulis dengan `*teks miring*`
- **_Tebal dan miring_** ditulis dengan `***tebal dan miring***`
- ~~Teks dicoret~~ ditulis dengan `~~teks dicoret~~`
- `Kode sebaris` ditulis dengan satu _backtick_ (`` `kode` ``)

### Daftar (List)

Gunakan tanda hubung (`-`) untuk _bullet list_ atau angka (`1.`) untuk _numbered list_, lalu beri **1 spasi** setelahnya.

- Contoh bullet pertama
- Contoh bullet kedua
  - Sub-item (beri 2 spasi menjorok ke dalam)

1. Langkah pertama
2. Langkah kedua

### Kutipan (Blockquote)

Gunakan tanda `>` diikuti **1 spasi**:

> Kesederhanaan adalah kunci agar tulisan nyaman dibaca dan mudah diperbarui di masa depan.

### Tautan (Link) & Gambar

- Link: `[Teks yang tampil](https://developer.mozilla.org)`
- Gambar: `![Deskripsi singkat gambar](assets/contoh.webp)`

### Tabel

Gunakan tanda pipa (`|`) dan garis hubung (`-`) untuk menyusun data perbandingan:

| Fitur              | Markdown                   | HTML Manual               |
| :----------------- | :------------------------- | :------------------------ |
| Kecepatan tulis    | Sangat cepat               | Lebih lambat              |
| Keterbacaan mentah | Bersih seperti teks biasa  | Penuh tag pembuka/penutup |
| Dukungan CSS       | Otomatis setelah di-render | Langsung pakai `class`    |

### Blok Kode (Code Block)

Gunakan **3 _backtick_** (` ``` `) di atas dan di bawah, lalu tambahkan nama bahasanya agar pewarnaan sintaks (_syntax highlighting_) rapi:

```js
const sapa = (nama) => {
  return `Halo, ${nama}! Selamat belajar Markdown.`;
};

console.log(sapa("Wildan"));
```
