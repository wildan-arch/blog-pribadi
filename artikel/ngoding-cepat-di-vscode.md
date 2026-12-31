# Ngoding Cepat di VS Code: Shortcut dan Ekstensi yang Bikin Produktif

VS Code bukan cuma editor teks. Dengan shortcut yang tepat dan beberapa ekstensi, kita bisa menulis kode lebih cepat, mengurangi typo, dan menghindari gerakan mouse yang tidak perlu.

## 1. Shortcut Wajib Hafal

### Navigasi dan Edit Dasar

| Shortcut              | Fungsi                          |
| --------------------- | ------------------------------- |
| `Ctrl + P`            | Cari file cepat                 |
| `Ctrl + Shift + P`    | Command Palette                 |
| `Ctrl + B`            | Toggle sidebar                  |
| `Ctrl + \``           | Toggle terminal                 |
| `Alt + ↑ / ↓`         | Pindah baris                    |
| `Shift + Alt + ↑ / ↓` | Duplikat baris                  |
| `Ctrl + Shift + K`    | Hapus baris                     |
| `Ctrl + /`            | Toggle komentar                 |
| `Ctrl + D`            | Pilih kata yang sama berikutnya |
| `Ctrl + Shift + L`    | Pilih semua kemunculan kata     |
| `F2`                  | Rename symbol                   |
| `Ctrl + Space`        | Trigger IntelliSense            |

### Multi-cursor

- `Alt + Click` → tambah kursor di posisi lain
- `Ctrl + Alt + ↑ / ↓` → tambah kursor di baris atas/bawah
- `Ctrl + U` → undo kursor terakhir

Multi-cursor sangat berguna saat mengubah nama variabel di beberapa tempat sekaligus.

### Pencarian dan Replace

- `Ctrl + F` → cari dalam file
- `Ctrl + H` → replace dalam file
- `Ctrl + Shift + F` → cari di seluruh project
- `Ctrl + Shift + H` → replace di seluruh project

Gunakan regex di kotak pencarian (klik ikon `.*`) untuk pola yang lebih kompleks.

## 2. Fitur Bawaan yang Sering Terlupakan

### Emmet

Ketik singkatan lalu tekan `Tab`:

```html
div.card>h2.title+p.excerpt
```
