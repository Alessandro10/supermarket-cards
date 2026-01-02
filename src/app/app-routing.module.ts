import { Routes, RouterModule } from '@angular/router';
import { NgModule } from '@angular/core';

export const routes: Routes = [
  { path: '', redirectTo: 'cards', pathMatch: 'full' },
  { path: 'cards', loadComponent: () => import('./pages/cards/cards.page').then(m => m.CardsPage) },
  {
    path: 'barcode/:code',
    loadComponent: () => import('./pages/barcode/barcode.page').then(m => m.BarcodePage),
  },
  { path: 'add-card', loadComponent: () => import('./pages/add-card/add-card.page').then(m => m.AddCardPage) }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule {}
