# Build APK Lancarmath tanpa komputer

1. Buat akun GitHub atau masuk ke akun Anda.
2. Buat repository baru bernama `lancarmath-android`.
3. Unggah dan ekstrak isi ZIP ini ke repository (pastikan `package.json`, `capacitor.config.ts`, `www/`, dan folder `.github/` berada di root repository).
4. Buka tab **Actions** pada repository. Jika diminta, pilih **I understand my workflows, go ahead and enable them**.
5. Pilih workflow **Build Lancarmath APK**, lalu tekan **Run workflow**.
6. Tunggu sampai proses selesai dengan tanda centang hijau.
7. Buka hasil workflow, cari bagian **Artifacts**, lalu unduh `Lancarmath-debug-apk`.
8. Ekstrak ZIP artifact dan instal `app-debug.apk` di HP Android. Jika diminta, izinkan instalasi dari sumber tersebut.

Build pertama kali mungkin memerlukan beberapa menit. APK debug cocok untuk instalasi dan pengujian pribadi. Untuk distribusi publik/Play Store, buat APK release yang ditandatangani dengan signing key.
