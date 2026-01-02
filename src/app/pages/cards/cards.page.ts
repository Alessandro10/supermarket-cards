import {
  Component,
  NgZone,
  AfterViewInit,
  QueryList,
  ViewChildren,
  ElementRef,
  ViewChild,
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterModule } from '@angular/router';
import {
  IonHeader,
  IonToolbar,
  IonTitle,
  IonContent,
  IonList,
  IonItem,
  IonIcon,
  IonButton,
  IonSearchbar,
  Platform,
  IonGrid,
  IonRow,
  IonCol
} from '@ionic/angular/standalone';
import { StatusBar, Style } from '@capacitor/status-bar';
import JsBarcode from 'jsbarcode';
import QRCode from 'qrcode';
import { StorageService } from '../../services/storage.service';
import { FormsModule } from '@angular/forms';
import { Capacitor } from '@capacitor/core';
import { Directory, Encoding, Filesystem } from '@capacitor/filesystem';
import { FilePicker } from '@capawesome/capacitor-file-picker';


@Component({
  selector: 'app-cards',
  standalone: true,
  imports: [
     CommonModule,
    FormsModule, // ✅ serve per ngModel
    RouterModule,
    IonHeader,
    IonToolbar,
    IonTitle,
    IonContent,
    IonList,
    IonItem,
    IonIcon,
    IonButton,
    IonSearchbar,
    IonGrid,  // ✅ serve per griglia
    IonRow,   // ✅ serve per griglia
    IonCol    // ✅ serve per griglia
  ],
  templateUrl: './cards.page.html',
  styleUrls: ['./cards.page.scss'],
})
export class CardsPage implements AfterViewInit {

  @ViewChildren('barcodeSvg') barcodeSvgs!: QueryList<ElementRef<SVGElement>>;
  @ViewChildren('qrSvg') qrSvgs!: QueryList<ElementRef<SVGElement>>;

  @ViewChild('page', { read: ElementRef, static: false })
  pageRef!: ElementRef<HTMLElement>;
  presentingEl?: HTMLElement;

  cards: Array<{ name: string; barcode: string; logo?: string }> = [];
  filteredCards: Array<{ name: string; barcode: string; logo?: string }> = [];

  isGridView = true; // true = griglia
  searchText = '';

  constructor(
    private storageService: StorageService,
    private router: Router,
    private zone: NgZone,
    private platform: Platform
  ) {
    this.initializeApp();
    
  }

  ngAfterViewInit() {
    setTimeout(() => {
      this.presentingEl = this.pageRef?.nativeElement ?? undefined;
    }, 0);

    this.loadCards();

    // Aggiorna barcode/QR quando cambia la lista
    this.barcodeSvgs.changes.subscribe(() => this.renderCodes());
    this.qrSvgs.changes.subscribe(() => this.renderCodes());
  }

  async loadCards() {
    const cards = await this.storageService.getCards();
    //cards.push({ name: "test", barcode: "051111407592" });
    this.zone.run(() => {
      this.cards = (cards as Array<{ name: string; barcode: string; logo: string }>) ?? [];
      this.filteredCards = this.cards;
      // Lascia ad Angular il tempo di renderizzare la lista prima di disegnare i barcode
      setTimeout(() => this.drawSmallBarcodes(), 50);
    });
  }

  renderCodes() {
    this.filteredCards.forEach((card, index) => {
      // Barcode
      const barcodeEl = this.barcodeSvgs.toArray()[index];
      if (barcodeEl) {
        JsBarcode(barcodeEl.nativeElement, card.barcode, {
          format: 'CODE128',
          width: 2,
          height: 100,
          displayValue: true,
        });
      }

      // QR Code
      const qrEl = this.qrSvgs.toArray()[index];
      if (qrEl) {
        QRCode.toString(card.barcode, { type: 'svg', width: 100, margin: 1 })
          .then(svg => qrEl.nativeElement.innerHTML = svg);
      }
    });
  }

  toggleView() {
    this.isGridView = !this.isGridView;
  }

  filterCards() {
    const text = this.searchText.toLowerCase();
    console.log("il testo è" + text);
    this.filteredCards = this.cards.filter(c =>
      c.name.toLowerCase().includes(text) || c.barcode.includes(text)
    );
    setTimeout(() => this.renderCodes(), 50);
  }

  openBarcode(card: { name: string; barcode: string; photo?: string; logo?: string }) {
  const codeEnc = encodeURIComponent(card.barcode);

  this.router.navigate(
    ['/barcode', codeEnc],
    {
      queryParams: { name: card.name },
      state: { photo: card.photo },   // 👈 PASSI LA FOTO
      replaceUrl: true
    }
  );
}

  async deleteCard(index: number) {
    //const card = this.filteredCards[index];
    //this.cards = this.cards.filter(c => c !== card);
    this.cards.splice(index, 1);
    this.filteredCards = [...this.cards];
    await this.storageService.setCards(this.cards);
  }
  

  deleteAllCards() {
    this.cards = [];
    this.filteredCards = [];
  }

  goToAddCard() {
    this.router.navigate(['/add-card'], { replaceUrl: true });
  }

  initializeApp() {
    this.platform.ready().then(async () => {
      try {
        await StatusBar.setBackgroundColor({ color: '#ffffffff' });
        await StatusBar.setStyle({ style: Style.Light });
      } catch { }
    });
  }

  // Importa carte da un file JSON selezionato
importCards() {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = 'application/json';
    
    input.onchange = async (event: Event) => {
      const file = (event.target as HTMLInputElement).files?.[0];
      if (!file) return;

      const text = await file.text();
      try {
        const importedCards = JSON.parse(text) as Array<{ name: string; barcode: string }>;
        // this.cards = importedCards;
        this.cards.push(...importedCards);
        await this.storageService.setCards(this.cards);

        // Ridisegna i barcode
        setTimeout(() => this.drawSmallBarcodes(), 50);
      } catch (e) {
        console.error('File JSON non valido', e);
        alert('Errore: file JSON non valido');
      }
    };

    input.click();
  }

  drawSmallBarcodes() {
    const svgs = this.barcodeSvgs.toArray();
    svgs.forEach((svgRef, index) => {
      const code = this.cards[index]?.barcode;
      if (!code) return;

      // Pulizia, per evitare sovrapposizioni
      while (svgRef.nativeElement.firstChild) {
        svgRef.nativeElement.removeChild(svgRef.nativeElement.firstChild);
      }

      JsBarcode(svgRef.nativeElement, code, {
        format: 'CODE128',
      width: 1.5,          // più compatto per una riga
      height: 40,          // allineato al layout
      displayValue: true, // niente testo sotto (salva spazio)
      margin: 0
      });
    });
  }

  toBase64(str: string): string {
  return btoa(unescape(encodeURIComponent(str)));
}

/*async exportCards() {
  const dataStr = JSON.stringify(this.cards, null, 2);

  if (Capacitor.getPlatform() === 'web') {
    const blob = new Blob([dataStr], { type: 'application/json' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = 'cards.json';
    a.click();
    return;
  }

  try {
    await Filesystem.writeFile({
      path: 'cards.json',
      data: this.toBase64(dataStr), // ✅ BASE64
      directory: Directory.Data ,
    });

    alert('File salvato in Documenti');
  } catch (e) {
    console.error('Errore salvataggio file:', e);
    alert('Errore nel salvataggio file');
  }
}*/

async exportCards() {
  const dataStr = JSON.stringify(this.cards, null, 2);

  if (Capacitor.getPlatform() === 'web') {
    const blob = new Blob([dataStr], { type: 'application/json' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = 'cards.json';
    a.click();
    return;
  }

  try {
    await Filesystem.writeFile({
      path: 'cards.json',
      data: this.toBase64(dataStr), // ✅ BASE64
      directory: Directory.Documents,
    });

    alert('File salvato in Documenti');
  } catch (e) {
    console.error('Errore salvataggio file:', e);
    alert('Errore nel salvataggio file');
  }
}







}
