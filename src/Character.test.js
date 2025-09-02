import { Character } from './Character.js';

describe('Character', () => {
  test('should create character with valid parameters', () => {
    const character = new Character('Test', 'Bowman');
    expect(character.name).toBe('Test');
    expect(character.type).toBe('Bowman');
    expect(character.health).toBe(100);
    expect(character.level).toBe(1);
  });

  test('should throw error for invalid name length (too short)', () => {
    expect(() => new Character('A', 'Bowman')).toThrow('Имя должно быть строкой от 2 до 10 символов');
  });

  test('should throw error for invalid name length (too long)', () => {
    expect(() => new Character('VeryLongName', 'Bowman')).toThrow('Имя должно быть строкой от 2 до 10 символов');
  });

  test('should throw error for non-string name', () => {
    expect(() => new Character(123, 'Bowman')).toThrow('Имя должно быть строкой от 2 до 10 символов');
  });

  test('should throw error for invalid type', () => {
    expect(() => new Character('Test', 'InvalidType')).toThrow('Некорректный тип персонажа');
  });

  test('should level up correctly', () => {
    const character = new Character('Test', 'Bowman');
    character.attack = 25;
    character.defence = 25;
    
    character.levelUp();
    
    expect(character.level).toBe(2);
    expect(character.attack).toBe(30); // 25 * 1.2 = 30
    expect(character.defence).toBe(30); // 25 * 1.2 = 30
    expect(character.health).toBe(100);
  });

  test('should throw error when leveling up dead character', () => {
    const character = new Character('Test', 'Bowman');
    character.health = 0;
    
    expect(() => character.levelUp()).toThrow('Нельзя повысить левел умершего');
  });

  test('should calculate damage correctly', () => {
    const character = new Character('Test', 'Bowman');
    character.defence = 25; // 25% defence
    
    character.damage(40);
    
    // damage = 40 * (1 - 25/100) = 40 * 0.75 = 30
    expect(character.health).toBe(70);
  });

  test('should not allow health to go below 0', () => {
    const character = new Character('Test', 'Bowman');
    character.defence = 0;
    
    character.damage(150);
    
    expect(character.health).toBe(0);
  });

  test('should not take damage when already dead', () => {
    const character = new Character('Test', 'Bowman');
    character.health = 0;
    character.defence = 25;
    
    character.damage(40);
    
    expect(character.health).toBe(0);
  });

  test('should handle damage with 100% defence', () => {
    const character = new Character('Test', 'Bowman');
    character.defence = 100;
    
    character.damage(50);
    
    expect(character.health).toBe(100);
  });
});
