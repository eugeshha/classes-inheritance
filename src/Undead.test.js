import { Undead } from './Undead.js';

describe('Undead', () => {
  test('should create Undead with correct stats', () => {
    const undead = new Undead('TestUndead');
    
    expect(undead.name).toBe('TestUndead');
    expect(undead.type).toBe('Undead');
    expect(undead.health).toBe(100);
    expect(undead.level).toBe(1);
    expect(undead.attack).toBe(25);
    expect(undead.defence).toBe(25);
  });

  test('should inherit from Character', () => {
    const undead = new Undead('Test');
    expect(undead instanceof Undead).toBe(true);
  });
});
