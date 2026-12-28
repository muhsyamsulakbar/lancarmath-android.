# Lancarmath Android (Capacitor - offline)

Paket ini menyiapkan PWA Hitung Bersusun & Hafalan Perkalian sebagai proyek Android
berbasis Capacitor. Seluruh HTML, CSS, JavaScript, manifest, dan ikon berada di folder
`www/` sehingga aplikasi tidak perlu membuka URL Netlify saat dijalankan.

## Yang dibutuhkan
- Node.js LTS
- Android Studio + Android SDK
- JDK yang didukung oleh versi Android Gradle Plugin yang dipasang Android Studio

## Langkah build APK di Windows

1. Ekstrak ZIP ini.
2. Buka terminal/CMD di folder hasil ekstrak (folder yang berisi `package.json`).
3. Jalankan:

   ```bash
   npm install
   npx cap add android
   npx cap sync android
   npx cap open android
   ```

4. Android Studio akan terbuka. Tunggu Gradle Sync selesai.
5. Pilih **Build > Build Bundle(s) / APK(s) > Build APK(s)**.
6. Setelah selesai, pilih **locate** pada notifikasi build. APK debug biasanya berada di:

   `android/app/build/outputs/apk/debug/app-debug.apk`

## Catatan offline
- Konfigurasi ini tidak menetapkan URL Netlify. Konten aplikasi disajikan dari aset lokal di APK.
- Jangan mengganti konfigurasi dengan `server.url` yang menunjuk ke Netlify.
- Fungsi inti pada file sumber yang diperiksa tidak memakai library/CDN eksternal.
- Progres menggunakan `localStorage` di WebView aplikasi.
- Uji dengan mode pesawat: buka aplikasi, coba latihan, tutup dan buka lagi, lalu pastikan progres tetap tersimpan.

## Catatan penting
ZIP ini adalah **proyek sumber Android siap dibuild**, bukan APK final. APK final perlu dibangun di komputer yang sudah memasang Android Studio/Android SDK. Setelah APK dibuat, uji di perangkat Android nyata.
