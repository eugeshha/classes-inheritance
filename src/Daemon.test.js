import { Daemon } from './Daemon.js';

describe('Daemon', () => {
  test('should create Daemon with correct stats', () => {
    const daemon = new Daemon('TestDaemon');
    
    expect(daemon.name).toBe('TestDaemon');
    expect(daemon.type).toBe('Daemon');
    expect(daemon.health).toBe(100);
    expect(daemon.level).toBe(1);
    expect(daemon.attack).toBe(10);
    expect(daemon.defence).toBe(40);
  });

  test('should inherit from Character', () => {
    const daemon = new Daemon('Test');
    expect(daemon instanceof Daemon).toBe(true);
  });
});
