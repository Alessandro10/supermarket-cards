import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.example.supermarketcards',
  appName: 'supermarket-cards',
  webDir: 'dist/supermarket-cards',
  plugins: {
    StatusBar: {
      backgroundColor: "#ffffff",
      style: "DARK",
      overlaysWebView: false   // <--- IMPORTANTISSIMO
    }
  }
};

export default config;
