import { Character } from './Character.js';
import { Bowman } from './Bowman.js';
import { Swordsman } from './Swordsman.js';
import { Magician } from './Magician.js';
import { Daemon } from './Daemon.js';
import { Undead } from './Undead.js';
import { Zombie } from './Zombie.js';

// Экспорт всех классов
export {
  Character,
  Bowman,
  Swordsman,
  Magician,
  Daemon,
  Undead,
  Zombie,
};

// Демонстрация работы классов
console.log('Classes and Inheritance Demo');

// Создание персонажей
const bowman = new Bowman('Лучник');
const swordsman = new Swordsman('Мечник');
const magician = new Magician('Маг');

console.log('Bowman:', bowman);
console.log('Swordsman:', swordsman);
console.log('Magician:', magician);

// Демонстрация методов
console.log('Before levelUp - Bowman level:', bowman.level);
bowman.levelUp();
console.log('After levelUp - Bowman level:', bowman.level);

console.log('Before damage - Bowman health:', bowman.health);
bowman.damage(20);
console.log('After damage - Bowman health:', bowman.health);
