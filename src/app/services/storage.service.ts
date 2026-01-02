import { Injectable } from '@angular/core';
import { Preferences } from '@capacitor/preferences';

@Injectable({ providedIn: 'root' })
export class StorageService {
  async saveCard(card: any) {
    const cards = await this.getCards();
    cards.push(card);
    await Preferences.set({ key: 'cards', value: JSON.stringify(cards) });
  }

  async getCards(): Promise<any[]> {
    const { value } = await Preferences.get({ key: 'cards' });
    return value ? JSON.parse(value) : [];
  }

  async clearCards() {
    await Preferences.remove({ key: 'cards' });
  }

  async setCards(cards: any[]) {
    await Preferences.set({ key: 'cards', value: JSON.stringify(cards) });
  }

}
