import { Bowman } from './Bowman.js';

describe('Bowman', () => {
  test('should create Bowman with correct stats', () => {
    const bowman = new Bowman('TestBowman');
    
    expect(bowman.name).toBe('TestBowman');
    expect(bowman.type).toBe('Bowman');
    expect(bowman.health).toBe(100);
    expect(bowman.level).toBe(1);
    expect(bowman.attack).toBe(25);
    expect(bowman.defence).toBe(25);
  });

  test('should inherit from Character', () => {
    const bowman = new Bowman('Test');
    expect(bowman instanceof Bowman).toBe(true);
  });
});
