import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { IonicModule } from '@ionic/angular';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { ZXingScannerModule } from '@zxing/ngx-scanner';

import { AppComponent } from './app.component';
import { AppRoutingModule } from './app-routing.module';
import { CardsPage } from './pages/cards/cards.page';
import { AddCardPage } from './pages/add-card/add-card.page';

@NgModule({
  declarations: [
    AppComponent,
    CardsPage,
    AddCardPage
  ],
  imports: [
    BrowserModule,
    IonicModule.forRoot(),
    AppRoutingModule,
    FormsModule,
    CommonModule,
    ZXingScannerModule
  ],
  bootstrap: [AppComponent]
})
export class AppModule {}
