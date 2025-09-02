import { Character } from './Character.js';

/**
 * Класс зомби
 */
export class Zombie extends Character {
  constructor(name) {
    super(name, 'Zombie');
    this.attack = 40;
    this.defence = 10;
  }
}
