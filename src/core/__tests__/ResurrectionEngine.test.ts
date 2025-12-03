/**
 * Unit tests for ResurrectionEngine
 */

import { ResurrectionEngine } from '../ResurrectionEngine';
import { promises as fs } from 'fs';

jest.mock('fs', () => ({
  promises: {
    writeFile: jest.fn(),
    readFile: jest.fn()
  }
}));

describe('ResurrectionEngine', () => {
  let engine: ResurrectionEngine;

  beforeEach(() => {
    engine = new ResurrectionEngine(5, '.test-state.json');
    jest.clearAllMocks();
  });

  describe('State Capture', () => {
    it('should capture state snapshots', () => {
      engine.captureState('test-operation', { foo: 'bar' });
      const snapshots = engine.listSnapshots();
      expect(snapshots).toHaveLength(1);
      expect(snapshots[0].label).toBe('test-operation');
    });

    it('should create immutable snapshots', () => {
      const data = { value: 'original' };
      engine.captureState('test', data);
      data.value = 'modified';
      
      const snapshot = engine.getLatestSnapshot();
      expect(snapshot?.data.value).toBe('original');
    });

    it('should generate unique IDs for snapshots', () => {
      engine.captureState('test1', {});
      engine.captureState('test2', {});
      
      const snapshots = engine.listSnapshots();
      expect(snapshots[0].id).not.toBe(snapshots[1].id);
    });

    it('should include timestamp in snapshots', () => {
      const before = Date.now();
      engine.captureState('test', {});
      const after = Date.now();
      
      const snapshot = engine.getLatestSnapshot();
      expect(snapshot?.timestamp).toBeGreaterThanOrEqual(before);
      expect(snapshot?.timestamp).toBeLessThanOrEqual(after);
    });

    it('should generate checksum for data', () => {
      engine.captureState('test', { data: 'test' });
      const snapshot = engine.getLatestSnapshot();
      expect(snapshot?.checksum).toBeDefined();
      expect(typeof snapshot?.checksum).toBe('string');
    });
  });

  describe('History Management', () => {
    it('should maintain LIFO order', () => {
      engine.captureState('first', { order: 1 });
      engine.captureState('second', { order: 2 });
      engine.captureState('third', { order: 3 });
      
      const snapshots = engine.listSnapshots();
      expect(snapshots[0].label).toBe('first');
      expect(snapshots[2].label).toBe('third');
    });

    it('should respect max history size', () => {
      for (let i = 0; i < 10; i++) {
        engine.captureState(`test-${i}`, { value: i });
      }
      
      const snapshots = engine.listSnapshots();
      expect(snapshots).toHaveLength(5);
    });

    it('should remove oldest snapshots when limit exceeded', () => {
      for (let i = 0; i < 6; i++) {
        engine.captureState(`test-${i}`, { value: i });
      }
      
      const snapshots = engine.listSnapshots();
      expect(snapshots[0].label).toBe('test-1');
    });

    it('should clear history', () => {
      engine.captureState('test1', {});
      engine.captureState('test2', {});
      engine.clearHistory();
      
      expect(engine.listSnapshots()).toHaveLength(0);
    });
  });

  describe('Resurrection', () => {
    beforeEach(() => {
      engine.captureState('state1', { value: 1 });
      engine.captureState('state2', { value: 2 });
      engine.captureState('state3', { value: 3 });
    });

    it('should resurrect previous state', async () => {
      const snapshot = await engine.resurrect(1);
      expect(snapshot?.label).toBe('state3');
    });

    it('should remove states after resurrection point', async () => {
      await engine.resurrect(1);
      const snapshots = engine.listSnapshots();
      expect(snapshots).toHaveLength(2);
    });

    it('should resurrect multiple steps back', async () => {
      const snapshot = await engine.resurrect(2);
      expect(snapshot?.label).toBe('state2');
    });

    it('should throw error when no history exists', async () => {
      engine.clearHistory();
      await expect(engine.resurrect(1)).rejects.toThrow('graveyard is empty');
    });

    it('should throw error when steps exceed history', async () => {
      await expect(engine.resurrect(10)).rejects.toThrow('Cannot go back 10 steps');
    });

    it('should return null when resurrecting empty history', async () => {
      engine.clearHistory();
      await expect(engine.resurrect(1)).rejects.toThrow();
    });
  });

  describe('Persistence', () => {
    it('should persist state to disk', async () => {
      engine.captureState('test', { data: 'value' });
      await engine.persist();
      
      expect(fs.writeFile).toHaveBeenCalledWith(
        '.test-state.json',
        expect.any(String),
        'utf-8'
      );
    });

    it('should restore state from disk', async () => {
      const mockData = JSON.stringify([
        {
          id: 'test-id',
          timestamp: Date.now(),
          label: 'restored',
          data: { value: 'restored' },
          checksum: 'abc123'
        }
      ]);
      
      (fs.readFile as jest.Mock).mockResolvedValue(mockData);
      
      await engine.restore();
      const snapshots = engine.listSnapshots();
      expect(snapshots).toHaveLength(1);
      expect(snapshots[0].label).toBe('restored');
    });

    it('should handle missing persistence file gracefully', async () => {
      (fs.readFile as jest.Mock).mockRejectedValue(new Error('File not found'));
      
      await engine.restore();
      expect(engine.listSnapshots()).toHaveLength(0);
    });

    it('should handle corrupted persistence file', async () => {
      (fs.readFile as jest.Mock).mockResolvedValue('invalid json');
      
      await engine.restore();
      expect(engine.listSnapshots()).toHaveLength(0);
    });
  });

  describe('Snapshot Listing', () => {
    it('should list snapshots without data', () => {
      engine.captureState('test', { sensitive: 'data' });
      const snapshots = engine.listSnapshots();
      expect(snapshots[0].data).toBeUndefined();
    });

    it('should return empty array when no snapshots', () => {
      expect(engine.listSnapshots()).toEqual([]);
    });
  });

  describe('Latest Snapshot', () => {
    it('should return latest snapshot', () => {
      engine.captureState('first', {});
      engine.captureState('second', {});
      
      const latest = engine.getLatestSnapshot();
      expect(latest?.label).toBe('second');
    });

    it('should return null when no snapshots', () => {
      expect(engine.getLatestSnapshot()).toBeNull();
    });
  });
});
