import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.lancarmath.app',
  appName: 'Lancarmath',
  webDir: 'www',
  server: {
    // Jangan isi url di sini. Aplikasi memakai aset lokal yang dibundel ke APK.
    androidScheme: 'https'
  }
};

export default config;
