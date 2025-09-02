import { Character } from './Character.js';

/**
 * Класс мечника
 */
export class Swordsman extends Character {
  constructor(name) {
    super(name, 'Swordsman');
    this.attack = 40;
    this.defence = 10;
  }
}
