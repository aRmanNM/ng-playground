import { Component, inject } from '@angular/core';
import { DiceStoreService } from './providers/dice-store.service';

@Component({
  standalone: true,
  imports: [],
  providers: [DiceStoreService],
  selector: 'app-signal-store',
  template: `
  <button (click)="diceStore.roll()">Roll</button>
  <button (click)="diceStore.reset()">Reset</button>

  <p>last roll: {{ diceStore.lastRoll() ?? '-' }}</p>
  <p>total: {{ diceStore.total() }}</p>
  <p>sixes: {{ diceStore.sixes() }}</p>
  <p>history: {{ diceStore.rolls().join(', ') }}</p>
  `
})

export class SignalStoreComponent {
  readonly diceStore = inject(DiceStoreService);
}