import { Component } from '@angular/core';
import { IonicModule, Platform } from '@ionic/angular';
import { RouterModule } from '@angular/router';
import { StatusBar, Style } from '@capacitor/status-bar';

@Component({
  selector: 'app-root',
  standalone: true,
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss'],
  imports: [
    IonicModule,
    RouterModule
  ]
})
export class AppComponent {
  title = 'Supermarket Cards';

  constructor(private platform: Platform) {
    this.initializeApp();
  }

  async initializeApp() {
    await this.platform.ready();

    // Sfondo bianco e testo scuro
    await StatusBar.setBackgroundColor({ color: '#2ac71cff' });
    await StatusBar.setStyle({ style: Style.Dark });
  }
}
