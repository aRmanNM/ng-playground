import { computed, Injectable, signal } from '@angular/core';

@Injectable()
export class DiceStoreService {
  private readonly _rolls = signal<number[]>([]);
  readonly rolls = this._rolls.asReadonly();

  readonly lastRoll = computed(() => this._rolls().at(-1));
  readonly total = computed(() => this._rolls().reduce((sum, roll) => sum + roll, 0));
  readonly sixes = computed(() => this._rolls().filter((roll) => roll === 6).length);

  roll() {
    const value = Math.floor(Math.random() * 6) + 1;
    this._rolls.update((rolls) => [...rolls, value]);
  }

  reset() {
    this._rolls.set([]);
  }
}