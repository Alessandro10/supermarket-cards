# Supermarket Cards App

## ✅ Setup del progetto
1. Estrarre il progetto:
   ```bash
   unzip supermarket_cards_project_updated.zip
   cd supermarket-cards
   ```

2. Copiare il nuovo `package.json` e installare le dipendenze:
   ```bash
   npm install
   ```

3. Aggiungere piattaforme Capacitor:
   ```bash
   npx cap add android
   npx cap add ios
   ```

4. Build e sincronizza:
   ```bash
   ng build
   npx cap sync
   ```

## ✅ Configurazione Angular
- In `app.module.ts` aggiungi:
  - `FormsModule`
  - `IonicModule`
  - `ZXingScannerModule`

- In `app-routing.module.ts` aggiungi le rotte:
  - `/cards` → lista carte
  - `/add-card` → aggiunta carta

## ✅ Permessi Fotocamera
- **Android**: in `AndroidManifest.xml`:
  ```xml
  <uses-permission android:name="android.permission.CAMERA" />
  ```
- **iOS**: in `Info.plist`:
  ```xml
  <key>NSCameraUsageDescription</key>
  <string>Necessario per scannerizzare il codice a barre</string>
  ```

## ✅ Test Barcode Scanner
- Usa `<zxing-scanner (scanSuccess)="onCodeResult($event)"></zxing-scanner>` nella pagina `add-card`.
- Assicurati che il dispositivo abbia la fotocamera attiva.

## ✅ Deploy su Android/iOS
- Apri Android Studio:
  ```bash
  npx cap open android
  ```
- Apri Xcode:
  ```bash
  npx cap open ios
  ```

## ✅ Comandi utili
- Avvio locale:
  ```bash
  ng serve
  ```
- Build produzione:
  ```bash
  ng build --configuration production
  ```
