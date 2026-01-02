import { Component, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {
  IonHeader,
  IonToolbar,
  IonTitle,
  IonContent,
  IonItem,
  IonLabel,
  IonInput,
  IonButton,
  IonFooter
} from '@ionic/angular/standalone';
import { Camera, CameraResultType } from '@capacitor/camera';
import { StorageService } from '../../services/storage.service';
import { ZXingScannerModule } from '@zxing/ngx-scanner';
import { BarcodeFormat } from '@zxing/library';
import { Router } from '@angular/router';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-add-card',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    IonHeader,
    IonToolbar,
    IonTitle,
    IonContent,
    IonItem,
    IonLabel,
    IonInput,
    IonButton,
    IonFooter,
    ZXingScannerModule
  ],
  templateUrl: './add-card.page.html',
  styleUrls: ['./add-card.page.scss'],
  schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class AddCardPage {

  card: any = {
    name: '',
    barcode: '',
    photo: ''
  };

  logos: string[] = [];

  hasPermission = false;
  scannerEnabled = true;
  manualBarcode = false;

  currentDevice?: MediaDeviceInfo;
  availableDevices: MediaDeviceInfo[] = [];
  allowedFormats: any;

  /*constructor(
    private storageService: StorageService,
    private router: Router
  ) {
    this.checkCameraPermission();
    this.allowedFormats = Object.values(BarcodeFormat);
  }*/

  constructor(
    private http: HttpClient,
    private storageService: StorageService,
    private router: Router
  ) {
    this.checkCameraPermission();
    this.allowedFormats = Object.values(BarcodeFormat);
    this.loadLogos();
  }

  loadLogos() {
    this.http.get<string[]>('assets/loghi/loghi.json').subscribe({
      next: files => {
        console.log('LOGHI:', files);
        this.logos = files;
      },
      error: err => {
        console.error('Errore caricamento loghi', err);
      }
    });
  }


  selectLogo(logo: string) {
    this.card.logo = logo;
  }

  goToCard() {
    this.router.navigate(['/cards'], { replaceUrl: true });
  }

  async checkCameraPermission() {
    try {
      await navigator.mediaDevices.getUserMedia({ video: true });
      this.hasPermission = true;
    } catch {
      this.hasPermission = false;
    }
  }

  toggleManualBarcode() {
    this.manualBarcode = !this.manualBarcode;
    this.scannerEnabled = !this.manualBarcode;
  }

  onCamerasFound(devices: MediaDeviceInfo[]) {
    this.availableDevices = devices;
    const back = devices.find(d =>
      d.label.toLowerCase().includes('back')
    );
    this.currentDevice = back || devices[0];
  }

  onCodeResult(result: string) {
    let value = result;

    // EAN-13 fix
    if (/^\d{12}$/.test(value)) {
      value = '0' + value;
    }

    this.card.barcode = value;
    this.scannerEnabled = false; // stop scanner dopo lettura
  }

  async takePhoto() {
    const image = await Camera.getPhoto({
      quality: 70,
      allowEditing: false,
      resultType: CameraResultType.DataUrl
    });

    this.card.photo = image.dataUrl;
  }

  async saveCard() {
    if (!this.card.name || !this.card.barcode || !this.card.logo) {
      alert('Inserisci nome, barcode e logo');
      return;
    }
    this.card.logo = 'assets/loghi/' + this.card.logo;

    await this.storageService.saveCard(this.card);
    alert('Carta' + this.card.name + ' con barcode: ' + this.card.barcode + ' salvata!');
    this.goToCard();
  }
}
