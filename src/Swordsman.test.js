import { Swordsman } from './Swordsman.js';

describe('Swordsman', () => {
  test('should create Swordsman with correct stats', () => {
    const swordsman = new Swordsman('TestSword');
    
    expect(swordsman.name).toBe('TestSword');
    expect(swordsman.type).toBe('Swordsman');
    expect(swordsman.health).toBe(100);
    expect(swordsman.level).toBe(1);
    expect(swordsman.attack).toBe(40);
    expect(swordsman.defence).toBe(10);
  });

  test('should inherit from Character', () => {
    const swordsman = new Swordsman('Test');
    expect(swordsman instanceof Swordsman).toBe(true);
  });
});
