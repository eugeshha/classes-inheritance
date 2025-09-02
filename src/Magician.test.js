import { Magician } from './Magician.js';

describe('Magician', () => {
  test('should create Magician with correct stats', () => {
    const magician = new Magician('TestMagic');
    
    expect(magician.name).toBe('TestMagic');
    expect(magician.type).toBe('Magician');
    expect(magician.health).toBe(100);
    expect(magician.level).toBe(1);
    expect(magician.attack).toBe(10);
    expect(magician.defence).toBe(40);
  });

  test('should inherit from Character', () => {
    const magician = new Magician('Test');
    expect(magician instanceof Magician).toBe(true);
  });
});
