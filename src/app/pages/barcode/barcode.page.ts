import { Component, AfterViewInit, ViewChild, ElementRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import {
  IonHeader, IonToolbar, IonTitle, IonContent,
  IonButton,
  IonIcon
} from '@ionic/angular/standalone';
import JsBarcode from 'jsbarcode';
import QRCode from 'qrcode';
import { StorageService } from '../../services/storage.service';
import { AlertController, ToastController } from '@ionic/angular/standalone';

@Component({
  selector: 'app-barcode',
  standalone: true,
  imports: [
    CommonModule,
    RouterModule,
    IonHeader, IonToolbar, IonTitle, IonContent,
    IonButton , IonIcon
  ],
  templateUrl: './barcode.page.html',
  styleUrls: ['./barcode.page.scss'],
})
export class BarcodePage implements AfterViewInit {

  @ViewChild('barcodeBigSvg') barcodeBigSvg?: ElementRef<SVGElement>;
  @ViewChild('barcodeBigSvg2') barcodeBigSvg2?: ElementRef<SVGElement>;

  @ViewChild('qrSvg', { static: false }) qrSvg!: ElementRef<SVGElement>;

  code = '';
  name = '';
  vertical = false;
  photo!: string; // DataUrl

  constructor(private route: ActivatedRoute, private router: Router, 
    private storageService: StorageService, 
    private alertController: AlertController,
    private toastController: ToastController) {
    const codeParam = this.route.snapshot.paramMap.get('code');
    const nameParam = this.route.snapshot.queryParamMap.get('name');

    this.code = decodeURIComponent(codeParam ?? '');
    this.name = nameParam ?? '';
  }

  ngAfterViewInit(): void {
    if (!this.code) {
      this.goBack();
      return;
    }

    this.drawHorizontal();
    this.drawQrCode();
    //this.drawVertical();
  }

  private clear(svg?: ElementRef<SVGElement>) {
    if (!svg?.nativeElement) return;
    while (svg.nativeElement.firstChild) {
      svg.nativeElement.removeChild(svg.nativeElement.firstChild);
    }
  }

  private async drawQrCode() {
    if (!this.qrSvg) return;

    this.clear(this.qrSvg);

    await QRCode.toString(this.code, {
      type: 'svg',
      width: 300,
      margin: 1,
      errorCorrectionLevel: 'M'
    }).then(svg => {
      this.qrSvg.nativeElement.innerHTML = svg;
    });
  }


  private drawHorizontal() {
    if (!this.barcodeBigSvg) return;

    this.clear(this.barcodeBigSvg);
    JsBarcode(this.barcodeBigSvg.nativeElement, this.code, {
      format: 'CODE128',
      width: 4,
      height: 180,
      displayValue: true,
    });
  }

  private drawVertical() {
    if (!this.barcodeBigSvg) return;

    this.clear(this.barcodeBigSvg);
    JsBarcode(this.barcodeBigSvg.nativeElement, this.code, {
      format: 'CODE128',
      width: 5,
      height: 370,
      displayValue: true,
    });
  }

  toggleBarcode() {
    this.vertical = !this.vertical;
    console.log(this.vertical);
    if(this.vertical){
      this.drawVertical();
    } else {
      this.drawHorizontal();
    }
  }

  goBack(): void {
    this.router.navigate(['/cards'], { replaceUrl: true });
  }

  ngOnInit() {
    const nav = history.state;

    this.name = this.route.snapshot.queryParamMap.get('name') ?? 'Barcode';
    this.photo = nav?.photo;
  }

  /*async deleteCard() {
    // Legge tutte le carte dallo storage
    const cards = await this.storageService.getCards();

    // Filtra via la carta da eliminare
    const updatedCards = cards.filter(c => c.name !== this.name);

    // Salva le carte aggiornate
    await this.storageService.setCards(updatedCards);

    // Eventuale alert o toast
    alert('Carta eliminata!');

    // Torna alla lista carte
    this.router.navigate(['/cards'], { replaceUrl: true });
  }*/

    /*
async deleteCard() {
console.log('Creando toast...');
const toast = await this.toastController.create({
  header: 'Conferma eliminazione',
  message: `Carta "${this.name}" eliminata`,
  //duration: 2000,
  position: 'middle',
  cssClass: 'custom-toast'
});

console.log('Toast creato');
await toast.present();
console.log('Toast presentato');
await toast.onDidDismiss(); // ⬅️ QUESTA è la riga che mancava
console.log('Toast finito');


  // Rimuove la carta
  /*const cards = await this.storageService.getCards();
  const updatedCards = cards.filter(c => c.name !== this.name);
  await this.storageService.setCards(updatedCards);

  await toast.present();*/
 /* this.router.navigate(['/cards'], { replaceUrl: true });
}*/


async deleteCard() {
  const alert = await this.alertController.create({
    header: 'Conferma eliminazione',
    message: `Vuoi eliminare la carta "${this.name}"?`,
    buttons: [
      {
        text: 'No',
        role: 'cancel'
      },
      {
        text: 'Sì',
        role: 'destructive',
        handler: async () => {
          await this.confirmDelete();
        }
      }
    ]
  });

  await alert.present();
}

private async confirmDelete() {
  const cards = (await this.storageService.getCards()) || [];
  const updatedCards = cards.filter(c => c.name !== this.name);
  await this.storageService.setCards(updatedCards);

  const toast = await this.toastController.create({
    message: `Carta "${this.name}" eliminata`,
    duration: 2000,
    position: 'middle',
    cssClass: 'custom-toast'
  });

  await toast.present();
  await toast.onDidDismiss();

  this.router.navigate(['/cards'], { replaceUrl: true });
}



}
