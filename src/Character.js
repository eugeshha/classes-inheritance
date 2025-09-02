/**
 * Базовый класс для всех персонажей
 */
export class Character {
  constructor(name, type) {
    // Валидация имени
    if (typeof name !== 'string' || name.length < 2 || name.length > 10) {
      throw new Error('Имя должно быть строкой от 2 до 10 символов');
    }

    // Валидация типа
    const validTypes = ['Bowman', 'Swordsman', 'Magician', 'Daemon', 'Undead', 'Zombie'];
    if (!validTypes.includes(type)) {
      throw new Error('Некорректный тип персонажа');
    }

    this.name = name;
    this.type = type;
    this.health = 100;
    this.level = 1;
    this.attack = undefined;
    this.defence = undefined;
  }

  /**
   * Повышает уровень персонажа
   */
  levelUp() {
    if (this.health === 0) {
      throw new Error('Нельзя повысить левел умершего');
    }

    this.level += 1;
    this.attack = Math.round(this.attack * 1.2);
    this.defence = Math.round(this.defence * 1.2);
    this.health = 100;
  }

  /**
   * Наносит урон персонажу
   * @param {number} points - количество урона
   */
  damage(points) {
    if (this.health > 0) {
      const damage = points * (1 - this.defence / 100);
      this.health = Math.max(0, this.health - damage);
    }
  }
}
