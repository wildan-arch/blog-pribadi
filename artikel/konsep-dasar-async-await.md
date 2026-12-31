# Konsep Dasar Async dan Await di JavaScript

Saat mulai belajar JavaScript, kita sering menemui kode yang "belum selesai" saat dijalankan—misalnya mengambil data dari server, membaca file, atau menunggu timer. Di sinilah `async` dan `await` berperan.

## Masalah: Kode Asinkron

JavaScript berjalan pada satu thread. Jika ada operasi yang butuh waktu (seperti `fetch` atau `setTimeout`), kita tidak ingin seluruh halaman "membeku" menunggu hasilnya.

Sebelum ada `async/await`, kita biasanya memakai callback atau `Promise`:

```js
fetch("https://api.example.com/data")
  .then((response) => response.json())
  .then((data) => console.log(data))
  .catch((error) => console.error(error));
```
