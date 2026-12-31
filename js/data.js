// Sumber data artikel (MVP menggunakan array objek JavaScript)
// Nantinya mudah di-upgrade ke file JSON eksternal atau API.
const ARTICLES = [
  {
    id: 1,
    slug: "belajar-html-semantik",
    title: "Mengapa HTML Semantik Penting untuk Pemula?",
    date: "2026-12-20",
    category: "Coding",
    excerpt:
      "Bukan cuma soal tampilan yang rapi, HTML semantik membuat kode lebih mudah dibaca manusia, ramah SEO, dan lebih baik untuk aksesibilitas.",
    image:
      "https://images.unsplash.com/photo-1517180102446-f3ece451e9d8?w=800&q=80",
    content: `
      <p>Saat baru belajar membuat website, kita sering kali hanya mengandalkan tag <code>&lt;div&gt;</code> untuk membungkus semua elemen. Padahal, HTML5 menyediakan tag semantik yang memiliki makna jelas.</p>
      <h2>Apa Itu HTML Semantik?</h2>
      <p>HTML semantik adalah penggunaan tag HTML sesuai dengan fungsi dan arti kontennya. Contohnya menggunakan <code>&lt;header&gt;</code> untuk bagian atas, <code>&lt;nav&gt;</code> untuk navigasi, <code>&lt;main&gt;</code> untuk konten utama, dan <code>&lt;footer&gt;</code> untuk bagian bawah halaman.</p>
      <h2>Manfaat Utamanya</h2>
      <ul>
        <li><strong>Aksesibilitas:</strong> Pembaca layar (screen reader) lebih mudah menavigasi isi halaman.</li>
        <li><strong>SEO:</strong> Mesin pencari memahami hierarki dan topik utama artikel dengan lebih akurat.</li>
        <li><strong>Pemeliharaan Kode:</strong> Saat membuka ulang kode beberapa bulan kemudian, kamu langsung tahu fungsi tiap blok.</li>
      </ul>
      <blockquote>Kode yang baik bukan hanya bisa dipahami komputer, tapi juga nyaman dibaca oleh sesama manusia.</blockquote>
    `,
  },
  {
    id: 2,
    slug: "bahasa-inggris-akademik",
    title: "Belajar Bahasa Inggris Akademik: Dari Kesulitan ke Strategi",
    date: "2026-12-21",
    category: "Catatan Belajar",
    excerpt:
      "Kesulitan bahasa Inggris akademik bukan cuma kosakata, tapi cara berpikir dan struktur argumen. Ini tahapan belajar dan tools yang membantu.",
    image:
      "https://images.unsplash.com/photo-1543109740-4bdb38fda756?w=800&q=80",
    content: `
      <p>Bahasa Inggris akademik menuntut lebih dari sekadar grammar. Kamu perlu membaca cepat, menulis argumentatif, dan memahami struktur jurnal.</p>
      <h2>Kesulitan Utama</h2>
      <ul>
        <li><strong>Reading speed:</strong> Jurnal bahasa Inggris terasa lambat dibaca.</li>
        <li><strong>Academic vocabulary:</strong> Kata seperti <em>substantiate</em>, <em>mitigate</em>, <em>pivotal</em> jarang muncul di percakapan.</li>
        <li><strong>Struktur argumen:</strong> Menulis paragraf dengan topic sentence, evidence, dan analysis.</li>
        <li><strong>Listening lecturer:</strong> Aksen dan kecepatan dosen berbeda-beda.</li>
      </ul>
      <h2>Tahapan Belajar</h2>
      <ol>
        <li><strong>Minggu 1–2:</strong> Bangun kosakata akademik 10 kata/hari dengan Anki.</li>
        <li><strong>Minggu 3–4:</strong> Baca 1 abstrak jurnal/hari, tandai struktur: tujuan, metode, hasil.</li>
        <li><strong>Minggu 5–6:</strong> Latihan menulis 1 paragraf argumentatif/hari (topic sentence + 2 evidence).</li>
        <li><strong>Minggu 7–8:</strong> Shadowing video kuliah 10 menit/hari untuk listening.</li>
        <li><strong>Minggu 9–12:</strong> Tulis 1 ringkasan jurnal 300 kata/minggu, minta feedback.</li>
      </ol>
      <h2>Tools Pendukung</h2>
      <ul>
        <li><strong>Anki:</strong> Spaced repetition kosakata.</li>
        <li><strong>LingQ / Readlang:</strong> Baca sambil klik kata untuk terjemahan.</li>
        <li><strong>Grammarly / LanguageTool:</strong> Cek tulisan.</li>
        <li><strong>YouGlish:</strong> Cari pengucapan kata dalam konteks video nyata.</li>
        <li><strong>Zotero:</strong> Kelola referensi jurnal.</li>
      </ul>
      <h2>Ide Tool Buatan Sendiri</h2>
      <p>Buat <strong>vocab tracker</strong> sederhana: form input kata + contoh kalimat + tanggal review, simpan di localStorage, tampilkan kata yang jatuh tempo hari ini. Ini melatih spaced repetition tanpa aplikasi berat.</p>
    `,
  },
  {
    id: 3,
    slug: "bahasa-indonesia-slr",
    title: "Menulis Artikel dengan Metode SLR: Tips dan Trik",
    date: "2026-12-22",
    category: "Catatan Belajar",
    excerpt:
      "Systematic Literature Review bukan sekadar merangkum jurnal. Ini alur praktis dari menentukan pertanyaan hingga menyusun sintesis.",
    image:
      "https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?w=800&q=80",
    content: `
      <p>SLR (Systematic Literature Review) adalah metode meninjau literatur secara sistematis dan transparan. Tujuannya menjawab pertanyaan penelitian dengan bukti yang terkumpul.</p>
      <h2>Kesulitan Utama</h2>
      <ul>
        <li><strong>Pertanyaan penelitian kabur:</strong> Tanpa pertanyaan tajam, pencarian jurnal melebar.</li>
        <li><strong>Kriteria inklusi/eksklusi:</strong> Bingung menentukan jurnal mana yang masuk.</li>
        <li><strong>Data extraction:</strong> Menarik data dari banyak jurnal secara konsisten.</li>
        <li><strong>Sintesis:</strong> Menggabungkan temuan, bukan hanya menumpuk ringkasan.</li>
      </ul>
      <h2>Tahapan Belajar</h2>
      <ol>
        <li><strong>Tentukan pertanyaan:</strong> Pakai format PICO (Population, Intervention, Comparison, Outcome).</li>
        <li><strong>Rancang string pencarian:</strong> Gabungkan kata kunci dengan AND/OR, catat database (Google Scholar, Scopus, DOAJ).</li>
        <li><strong>Seleksi:</strong> Buat tabel screening: judul → abstrak → full text, dengan alasan eksklusi.</li>
        <li><strong>Ekstraksi data:</strong> Buat matriks: penulis, tahun, metode, sampel, temuan.</li>
        <li><strong>Sintesis:</strong> Kelompokkan temuan ke tema, cari pola dan kontradiksi.</li>
        <li><strong>Pelaporan:</strong> Ikuti diagram PRISMA untuk alur seleksi.</li>
      </ol>
      <h2>Tools Pendukung</h2>
      <ul>
        <li><strong>Zotero / Mendeley:</strong> Kelola referensi dan sitasi.</li>
        <li><strong>Rayyan:</strong> Screening jurnal kolaboratif.</li>
        <li><strong>Google Sheets:</strong> Matriks ekstraksi data.</li>
        <li><strong>PRISMA flow diagram generator:</strong> Visualisasi seleksi.</li>
      </ul>
      <h2>Ide Tool Buatan Sendiri</h2>
      <p>Buat <strong>SLR screening tracker</strong>: tabel HTML + localStorage dengan kolom judul, tahun, status (include/exclude/maybe), alasan. Tambahkan filter dan hitung otomatis jumlah included. Cocok untuk tugas akhir.</p>
    `,
  },
  {
    id: 4,
    slug: "matematika-diskrit",
    title: "Matematika Diskrit: Kesulitan dan Peta Belajar",
    date: "2026-12-23",
    category: "Coding",
    excerpt:
      "Logika, himpunan, relasi, graf, dan kombinatorika. Matematika diskrit menuntut latihan soal, bukan hanya membaca teori.",
    image:
      "https://images.unsplash.com/photo-1509228468518-180dd4864904?w=800&q=80",
    content: `
      <p>Matematika diskrit adalah fondasi ilmu komputer: logika, himpunan, relasi, fungsi, graf, dan kombinatorika.</p>
      <h2>Kesulitan Utama</h2>
      <ul>
        <li><strong>Logika proposisi:</strong> Membaca dan membuktikan validitas argumen.</li>
        <li><strong>Pembuktian:</strong> Induksi matematika dan proof by contradiction terasa abstrak.</li>
        <li><strong>Relasi & fungsi:</strong> Sifat refleksif, simetris, transitif membingungkan.</li>
        <li><strong>Graf:</strong> Membedakan Euler dan Hamilton, mencari lintasan terpendek.</li>
        <li><strong>Kombinatorika:</strong> Kapan pakai permutasi vs kombinasi.</li>
      </ul>
      <h2>Tahapan Belajar</h2>
      <ol>
        <li><strong>Logika:</strong> Latih tabel kebenaran 10 soal/hari, lalu bukti validitas.</li>
        <li><strong>Himpunan & relasi:</strong> Gambar diagram Venn dan matriks relasi untuk setiap soal.</li>
        <li><strong>Induksi:</strong> Kerjakan 5 soal induksi/minggu, tulis basis dan langkah induktif eksplisit.</li>
        <li><strong>Graf:</strong> Gambar graf manual, lalu cek dengan algoritma BFS/DFS.</li>
        <li><strong>Kombinatorika:</strong> Buat tabel keputusan: urutan penting? pengulangan boleh? → pilih rumus.</li>
      </ol>
      <h2>Tools Pendukung</h2>
      <ul>
        <li><strong>Desmos / GeoGebra:</strong> Visualisasi fungsi dan relasi.</li>
        <li><strong>Graph Online / Graphviz:</strong> Gambar graf dan cek lintasan.</li>
        <li><strong>Symbolab:</strong> Cek langkah penyelesaian.</li>
        <li><strong>Anki:</strong> Hafalan definisi dan teorema.</li>
      </ul>
      <h2>Ide Tool Buatan Sendiri</h2>
      <p>Buat <strong>truth table generator</strong> sederhana: input ekspresi logika (misal <code>p AND (q OR NOT r)</code>), output tabel kebenaran. Ini melatih parsing ekspresi sekaligus logika.</p>
    `,
  },
  {
    id: 5,
    slug: "pemrograman-berorientasi-objek",
    title: "PBO: Dari Class ke Arsitektur yang Rapi",
    date: "2026-12-24",
    category: "Coding",
    excerpt:
      "OOP bukan sekadar class dan object. Kesulitan sebenarnya ada di abstraksi, enkapsulasi, dan merancang relasi antar class.",
    image:
      "https://images.unsplash.com/photo-1515879218367-8466d910aaa4?w=800&q=80",
    content: `
      <p>Pemrograman Berorientasi Objek mengajak berpikir dalam objek: data dan perilaku dibungkus bersama.</p>
      <h2>Kesulitan Utama</h2>
      <ul>
        <li><strong>Abstraksi:</strong> Menentukan class mana yang perlu dibuat.</li>
        <li><strong>Enkapsulasi:</strong> Kapan atribut private, kapan public.</li>
        <li><strong>Inheritance vs composition:</strong> Salah pilih bikin kode kaku.</li>
        <li><strong>Polimorfisme:</strong> Memahami overriding vs overloading.</li>
        <li><strong>Desain relasi:</strong> One-to-many, many-to-many dalam kode.</li>
      </ul>
      <h2>Tahapan Belajar</h2>
      <ol>
        <li><strong>Class & object:</strong> Buat class sederhana (Buku, Mahasiswa) dengan atribut dan method.</li>
        <li><strong>Enkapsulasi:</strong> Terapkan getter/setter dengan validasi.</li>
        <li><strong>Inheritance:</strong> Buat hierarki 3 level, lalu refactor ke composition.</li>
        <li><strong>Polimorfisme:</strong> Buat interface/superclass dengan 3 implementasi berbeda.</li>
        <li><strong>SOLID:</strong> Pelajari 5 prinsip, refactor satu proyek kecil.</li>
        <li><strong>Design pattern:</strong> Mulai dari Factory, Observer, Strategy.</li>
      </ol>
      <h2>Tools Pendukung</h2>
      <ul>
        <li><strong>IntelliJ / VS Code + extension:</strong> Refactoring dan navigasi class.</li>
        <li><strong>PlantUML / Mermaid:</strong> Diagram class dari kode.</li>
        <li><strong>JUnit / pytest:</strong> Unit test untuk method.</li>
        <li><strong>Refactoring Guru:</strong> Referensi design pattern visual.</li>
      </ul>
      <h2>Ide Tool Buatan Sendiri</h2>
      <p>Buat <strong>class diagram generator</strong> sederhana: parse file kode (regex untuk <code>class</code>, atribut, method), output Mermaid diagram. Ini melatih parsing sekaligus memahami struktur OOP.</p>
    `,
  },
  {
    id: 6,
    slug: "algoritma-pemrograman-1",
    title: "Alpro 1: Fondasi Logika dan Alur Program",
    date: "2026-12-25",
    category: "Coding",
    excerpt:
      "Alpro 1 adalah gerbang logika pemrograman. Kesulitan utama biasanya di variabel, percabangan, dan perulangan yang belum intuitif.",
    image:
      "https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=800&q=80",
    content: `
      <p>Algoritma dan Pemrograman 1 membahas dasar: variabel, tipe data, input/output, percabangan, dan perulangan.</p>
      <h2>Kesulitan Utama</h2>
      <ul>
        <li><strong>Variabel & tipe data:</strong> Bingung kapan pakai int, float, string.</li>
        <li><strong>Percabangan:</strong> Nested if yang rumit dibaca.</li>
        <li><strong>Perulangan:</strong> Kapan for vs while, dan menghindari infinite loop.</li>
        <li><strong>Trace program:</strong> Menelusuri nilai variabel langkah demi langkah.</li>
        <li><strong>Dekomposisi:</strong> Memecah masalah besar jadi langkah kecil.</li>
      </ul>
      <h2>Tahapan Belajar</h2>
      <ol>
        <li><strong>Minggu 1–2:</strong> Tulis 10 program input/output sederhana.</li>
        <li><strong>Minggu 3–4:</strong> Latih if/else dengan studi kasus nilai mahasiswa.</li>
        <li><strong>Minggu 5–6:</strong> For/while: cetak pola, jumlah deret, faktorial.</li>
        <li><strong>Minggu 7–8:</strong> Trace program manual di kertas sebelum run.</li>
        <li><strong>Minggu 9–10:</strong> Dekomposisi: pecah masalah jadi fungsi kecil.</li>
      </ol>
      <h2>Tools Pendukung</h2>
      <ul>
        <li><strong>Python Tutor (pythontutor.com):</strong> Visualisasi eksekusi langkah demi langkah.</li>
        <li><strong>Flowgorithm:</strong> Flowchart interaktif untuk pemula.</li>
        <li><strong>Replit / JDoodle:</strong> Compile online tanpa setup.</li>
        <li><strong>Exercism:</strong> Latihan bertahap dengan feedback.</li>
      </ul>
      <h2>Ide Tool Buatan Sendiri</h2>
      <p>Buat <strong>trace table generator</strong>: input kode sederhana (for/if), output tabel nilai variabel per iterasi. Ini memaksa kamu memahami eksekusi, bukan hanya syntax.</p>
    `,
  },
  {
    id: 7,
    slug: "algoritma-pemrograman-2",
    title: "Alpro 2: Array, Fungsi, dan Struktur Data Dasar",
    date: "2026-12-26",
    category: "Coding",
    excerpt:
      "Alpro 2 naik level: array, fungsi, pointer/reference, dan struktur data dasar. Kesulitan utama di indeks dan abstraksi fungsi.",
    image:
      "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=800&q=80",
    content: `
      <p>Alpro 2 melanjutkan Alpro 1 dengan array, fungsi, pencarian, pengurutan, dan struktur data dasar.</p>
      <h2>Kesulitan Utama</h2>
      <ul>
        <li><strong>Array & indeks:</strong> Off-by-one error dan array multidimensi.</li>
        <li><strong>Fungsi:</strong> Kapan pakai parameter by value vs by reference.</li>
        <li><strong>Pencarian & pengurutan:</strong> Memahami kompleksitas linear vs binary.</li>
        <li><strong>String manipulation:</strong> Indeks dan slicing.</li>
        <li><strong>Debugging:</strong> Menemukan bug di kode yang panjang.</li>
      </ul>
      <h2>Tahapan Belajar</h2>
      <ol>
        <li><strong>Array 1D:</strong> Latih input, cetak, cari nilai maksimum/minimum.</li>
        <li><strong>Array 2D:</strong> Matriks: penjumlahan, transpose, pencarian.</li>
        <li><strong>Fungsi:</strong> Refactor program Alpro 1 jadi fungsi-fungsi kecil.</li>
        <li><strong>Sorting:</strong> Implementasi bubble, selection, insertion manual.</li>
        <li><strong>Searching:</strong> Linear vs binary, bandingkan langkah.</li>
        <li><strong>Proyek kecil:</strong> Aplikasi CRUD sederhana dengan array.</li>
      </ol>
      <h2>Tools Pendukung</h2>
      <ul>
        <li><strong>Visualgo:</strong> Animasi sorting dan searching.</li>
        <li><strong>Python Tutor:</strong> Visualisasi array dan fungsi.</li>
        <li><strong>GDB / debugger IDE:</strong> Breakpoint dan watch variable.</li>
        <li><strong>LeetCode Easy / HackerRank:</strong> Latihan array dan string.</li>
      </ul>
      <h2>Ide Tool Buatan Sendiri</h2>
      <p>Buat <strong>sorting visualizer</strong> sederhana dengan HTML canvas: tampilkan bar array, animasikan bubble sort langkah demi langkah. Ini memperkuat pemahaman algoritma.</p>
    `,
  },
  {
    id: 8,
    slug: "pendidikan-agama-islam",
    title: "PAI: Belajar Reflektif, Bukan Sekadar Hafalan",
    date: "2026-12-27",
    category: "Catatan Belajar",
    excerpt:
      "PAI sering dianggap hafalan. Padahal intinya refleksi dan penerapan nilai. Ini cara belajar yang lebih bermakna.",
    image:
      "https://images.unsplash.com/photo-1585036156171-384164a8c675?w=800&q=80",
    content: `
      <p>Pendidikan Agama Islam mencakup akidah, akhlak, fikih, dan sejarah. Kesulitan biasanya bukan di materi, tapi di menghubungkan teori dengan kehidupan.</p>
      <h2>Kesulitan Utama</h2>
      <ul>
        <li><strong>Hafalan dalil:</strong> Ayat dan hadis terasa terpisah dari konteks.</li>
        <li><strong>Memahami konteks:</strong> Latar belakang turunnya ayat atau hadis.</li>
        <li><strong>Refleksi:</strong> Menghubungkan materi dengan pengalaman pribadi.</li>
        <li><strong>Diskusi:</strong> Menyampaikan argumen dengan adab.</li>
      </ul>
      <h2>Tahapan Belajar</h2>
      <ol>
        <li><strong>Peta konsep:</strong> Buat mind map per tema (akidah, akhlak, fikih).</li>
        <li><strong>Konteks:</strong> Untuk setiap dalil, catat asbabun nuzul/ wurud.</li>
        <li><strong>Jurnal refleksi:</strong> Tulis 3 paragraf: materi, pemahaman, penerapan.</li>
        <li><strong>Diskusi:</strong> Latih menyampaikan pendapat dengan struktur: dalil, alasan, kesimpulan.</li>
        <li><strong>Proyek:</strong> Buat konten edukatif (poster, video pendek) tentang satu nilai.</li>
      </ol>
      <h2>Tools Pendukung</h2>
      <ul>
        <li><strong>Notion / Obsidian:</strong> Catatan terhubung antar tema.</li>
        <li><strong>Quran.com / Tafsir:</strong> Baca ayat dengan terjemahan dan tafsir.</li>
        <li><strong>Anki:</strong> Hafalan dalil dengan konteks.</li>
        <li><strong>Google Keep:</strong> Jurnal refleksi harian.</li>
      </ul>
      <h2>Ide Tool Buatan Sendiri</h2>
      <p>Buat <strong>jurnal refleksi PAI</strong> sederhana: form dengan kolom materi, dalil, refleksi, aksi. Simpan di localStorage, tampilkan riwayat per pekan.</p>
    `,
  },
  {
    id: 9,
    slug: "elektronika-digital",
    title: "Elektronika Digital: Dari Gerbang Logika ke Rangkaian",
    date: "2026-12-28",
    category: "Coding",
    excerpt:
      "Elektronika digital menghubungkan logika Boolean dengan rangkaian nyata. Kesulitan utama di minimisasi dan timing.",
    image:
      "https://images.unsplash.com/photo-1518770660439-4636190af475?w=800&q=80",
    content: `
      <p>Elektronika digital membahas gerbang logika, aljabar Boolean, rangkaian kombinasional, dan sekuensial.</p>
      <h2>Kesulitan Utama</h2>
      <ul>
        <li><strong>Gerbang logika:</strong> Membaca diagram rangkaian dan tabel kebenaran.</li>
        <li><strong>Aljabar Boolean:</strong> Penyederhanaan ekspresi dengan hukum Boolean.</li>
        <li><strong>Karnaugh map:</strong> Minimisasi fungsi 3–4 variabel.</li>
        <li><strong>Rangkaian sekuensial:</strong> Flip-flop, clock, dan state.</li>
        <li><strong>Timing:</strong> Propagation delay dan glitch.</li>
      </ul>
      <h2>Tahapan Belajar</h2>
      <ol>
        <li><strong>Gerbang dasar:</strong> AND, OR, NOT, NAND, NOR — tabel kebenaran manual.</li>
        <li><strong>Aljabar Boolean:</strong> Latih 10 penyederhanaan/hari.</li>
        <li><strong>Karnaugh map:</strong> Mulai 2 variabel, naik ke 4 variabel.</li>
        <li><strong>Rangkaian kombinasional:</strong> Adder, multiplexer, decoder.</li>
        <li><strong>Flip-flop:</strong> SR, JK, D — gambar timing diagram.</li>
        <li><strong>Proyek:</strong> Rancang rangkaian counter sederhana.</li>
      </ol>
      <h2>Tools Pendukung</h2>
      <ul>
        <li><strong>Logisim / Logisim Evolution:</strong> Simulasi rangkaian digital.</li>
        <li><strong>Digital (hneemann):</strong> Simulator rangkaian ringan.</li>
        <li><strong>Falstad Circuit Simulator:</strong> Simulasi online.</li>
        <li><strong>Karnaugh Map Solver:</strong> Cek hasil minimisasi.</li>
      </ul>
      <h2>Ide Tool Buatan Sendiri</h2>
      <p>Buat <strong>Karnaugh map solver</strong> sederhana: input minterm (misal 1,3,7), output ekspresi Boolean tersederhana. Ini melatih logika sekaligus algoritma minimisasi.</p>
    `,
  },
  {
    id: 10,
    slug: "statistika-probabilitas",
    title: "Statistika & Probabilitas: Belajar dengan Data Nyata",
    date: "2026-12-29",
    category: "Catatan Belajar",
    excerpt:
      "Statistika dan probabilitas sering terasa abstrak. Kuncinya: hubungkan rumus dengan data nyata dan visualisasi.",
    image:
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&q=80",
    content: `
      <p>Statistika dan probabilitas membahas deskripsi data, distribusi, inferensi, dan ketidakpastian.</p>
      <h2>Kesulitan Utama</h2>
      <ul>
        <li><strong>Ukuran pemusatan & penyebaran:</strong> Kapan pakai mean, median, modus.</li>
        <li><strong>Distribusi:</strong> Normal, binomial, Poisson — kapan dipakai.</li>
        <li><strong>Probabilitas bersyarat:</strong> Bayes theorem terasa berputar.</li>
        <li><strong>Uji hipotesis:</strong> p-value, H0, H1, alpha membingungkan.</li>
        <li><strong>Interpretasi:</strong> Membaca output SPSS/R tanpa paham konsep.</li>
      </ul>
      <h2>Tahapan Belajar</h2>
      <ol>
        <li><strong>Statistik deskriptif:</strong> Hitung mean, median, std dev dari dataset nyata.</li>
        <li><strong>Visualisasi:</strong> Histogram, boxplot, scatter — interpretasi.</li>
        <li><strong>Probabilitas:</strong> Latih soal dadu/kartu, lalu probabilitas bersyarat.</li>
        <li><strong>Distribusi:</strong> Simulasi binomial dan normal dengan Python/Spreadsheet.</li>
        <li><strong>Inferensi:</strong> Uji t sederhana, tulis interpretasi dalam kalimat.</li>
        <li><strong>Proyek:</strong> Analisis dataset publik (misal CSV) dan laporkan temuan.</li>
      </ol>
      <h2>Tools Pendukung</h2>
      <ul>
        <li><strong>Google Sheets / Excel:</strong> Statistik dasar dan chart.</li>
        <li><strong>Python (pandas, matplotlib, scipy):</strong> Analisis dan simulasi.</li>
        <li><strong>JASP / Jamovi:</strong> Statistik GUI gratis.</li>
        <li><strong>Seeing Theory:</strong> Visualisasi interaktif probabilitas.</li>
      </ul>
      <h2>Ide Tool Buatan Sendiri</h2>
      <p>Buat <strong>kalkulator statistik deskriptif</strong>: input array angka, output mean, median, modus, std dev, dan histogram sederhana. Cocok untuk verifikasi tugas.</p>
    `,
  },
  {
    id: 11,
    slug: "ngoding-cepat-di-vscode",
    title: "Tips Ngoding Cepat di VS Code",
    date: "2026-12-25",
    category: "Tips",
    excerpt:
      "VS Code punya banyak shortcut dan ekstensi yang bisa mempercepat alur kerja. Ini daftar yang paling sering dipakai sehari-hari.",
    image:
      "https://images.unsplash.com/photo-1628258334105-2a0b3d6efee1?q=80&w=387&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D ",
    file: "artikel/ngoding-cepat-di-vscode.md",
  },
  {
    id: 12,
    slug: "panduan-markdown",
    title: "Panduan Belajar markdown",
    date: "2026-12-31",
    category: "Catatan Belajar",
    excerpt: "Panduan Markdown pamungkas",
    image:
      "https://images.unsplash.com/photo-1628258334105-2a0b3d6efee1?q=80&w=387&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D ",
    file: "artikel/panduan-lengkap-markdown.md",
  },
  {
    id: 13,
    slug: "slr-sistem-informasi-obat-digital-lansia",
    title:
      "Analisis Kebutuhan dan Tantangan Sistem Informasi Obat Digital bagi Pasien Lanjut Usia serta Pendamping: Systematic Literature Review",
    date: "2026-12-31",
    category: "Catatan Belajar",
    excerpt:
      "Dokumentasi penyusunan artikel ilmiah menggunakan metode Systematic Literature Review (SLR) dan alur PRISMA untuk memetakan solusi informasi obat digital bagi lansia.",
    image:
      "https://images.unsplash.com/photo-1455390582262-044cdead277a?q=80&w=773&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
    file: "artikel/slr-sistem-informasi-obat-lansia.md",
  },
];
