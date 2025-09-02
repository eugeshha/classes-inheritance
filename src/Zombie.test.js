import { Zombie } from './Zombie.js';

describe('Zombie', () => {
  test('should create Zombie with correct stats', () => {
    const zombie = new Zombie('TestZombie');
    
    expect(zombie.name).toBe('TestZombie');
    expect(zombie.type).toBe('Zombie');
    expect(zombie.health).toBe(100);
    expect(zombie.level).toBe(1);
    expect(zombie.attack).toBe(40);
    expect(zombie.defence).toBe(10);
  });

  test('should inherit from Character', () => {
    const zombie = new Zombie('Test');
    expect(zombie instanceof Zombie).toBe(true);
  });
});
