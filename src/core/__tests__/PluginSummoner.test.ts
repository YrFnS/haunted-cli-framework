/**
 * Unit tests for PluginSummoner
 */

import { PluginSummoner } from '../PluginSummoner';
import { Plugin } from '../../types';

describe('PluginSummoner', () => {
  let summoner: PluginSummoner;
  let mockFramework: any;

  beforeEach(() => {
    mockFramework = {
      logger: {
        info: jest.fn(),
        error: jest.fn()
      }
    };
    summoner = new PluginSummoner(['./test-plugins'], mockFramework);
  });

  describe('Plugin Loading', () => {
    it('should load plugin only once', async () => {
      const mockPlugin: Plugin = {
        name: 'test-plugin',
        version: '1.0.0',
        description: 'Test plugin',
        init: jest.fn(),
        execute: jest.fn().mockResolvedValue('result')
      };

      // Mock the import
      jest.spyOn(summoner as any, 'loadPlugin').mockResolvedValue(mockPlugin);

      await summoner.summon('test-plugin');
      await summoner.summon('test-plugin');

      expect(mockPlugin.init).toHaveBeenCalledTimes(1);
    });

    it('should call plugin init on first summon', async () => {
      const mockPlugin: Plugin = {
        name: 'test-plugin',
        version: '1.0.0',
        description: 'Test plugin',
        init: jest.fn(),
        execute: jest.fn()
      };

      jest.spyOn(summoner as any, 'loadPlugin').mockResolvedValue(mockPlugin);

      await summoner.summon('test-plugin');
      expect(mockPlugin.init).toHaveBeenCalledWith(mockFramework);
    });

    it('should return cached plugin on subsequent summons', async () => {
      const mockPlugin: Plugin = {
        name: 'test-plugin',
        version: '1.0.0',
        description: 'Test plugin',
        execute: jest.fn()
      };

      jest.spyOn(summoner as any, 'loadPlugin').mockResolvedValue(mockPlugin);

      const plugin1 = await summoner.summon('test-plugin');
      const plugin2 = await summoner.summon('test-plugin');

      expect(plugin1).toBe(plugin2);
    });
  });

  describe('Plugin Validation', () => {
    it('should validate plugin has required fields', () => {
      const validPlugin = {
        name: 'test',
        version: '1.0.0',
        execute: jest.fn()
      };

      expect((summoner as any).isValidPlugin(validPlugin)).toBe(true);
    });

    it('should reject plugin without name', () => {
      const invalidPlugin = {
        version: '1.0.0',
        execute: jest.fn()
      };

      expect((summoner as any).isValidPlugin(invalidPlugin)).toBe(false);
    });

    it('should reject plugin without version', () => {
      const invalidPlugin = {
        name: 'test',
        execute: jest.fn()
      };

      expect((summoner as any).isValidPlugin(invalidPlugin)).toBe(false);
    });

    it('should reject plugin without execute', () => {
      const invalidPlugin = {
        name: 'test',
        version: '1.0.0'
      };

      expect((summoner as any).isValidPlugin(invalidPlugin)).toBe(false);
    });
  });

  describe('Plugin Execution', () => {
    it('should execute plugin with args', async () => {
      const mockPlugin: Plugin = {
        name: 'test-plugin',
        version: '1.0.0',
        description: 'Test plugin',
        execute: jest.fn().mockResolvedValue('result')
      };

      jest.spyOn(summoner as any, 'loadPlugin').mockResolvedValue(mockPlugin);

      const result = await summoner.executePlugin('test-plugin', { foo: 'bar' });
      
      expect(mockPlugin.execute).toHaveBeenCalledWith({ foo: 'bar' });
      expect(result).toBe('result');
    });

    it('should summon plugin before execution', async () => {
      const mockPlugin: Plugin = {
        name: 'test-plugin',
        version: '1.0.0',
        description: 'Test plugin',
        init: jest.fn(),
        execute: jest.fn().mockResolvedValue('result')
      };

      jest.spyOn(summoner as any, 'loadPlugin').mockResolvedValue(mockPlugin);

      await summoner.executePlugin('test-plugin', {});
      expect(mockPlugin.init).toHaveBeenCalled();
    });
  });

  describe('Plugin Banishment', () => {
    it('should call cleanup when banishing plugin', async () => {
      const mockPlugin: Plugin = {
        name: 'test-plugin',
        version: '1.0.0',
        description: 'Test plugin',
        execute: jest.fn(),
        cleanup: jest.fn()
      };

      jest.spyOn(summoner as any, 'loadPlugin').mockResolvedValue(mockPlugin);

      await summoner.summon('test-plugin');
      summoner.banish('test-plugin');

      expect(mockPlugin.cleanup).toHaveBeenCalled();
    });

    it('should remove plugin from cache', async () => {
      const mockPlugin: Plugin = {
        name: 'test-plugin',
        version: '1.0.0',
        description: 'Test plugin',
        execute: jest.fn()
      };

      jest.spyOn(summoner as any, 'loadPlugin').mockResolvedValue(mockPlugin);

      await summoner.summon('test-plugin');
      summoner.banish('test-plugin');

      const summoned = summoner.listSummoned();
      expect(summoned).toHaveLength(0);
    });

    it('should handle banishing non-existent plugin', () => {
      expect(() => summoner.banish('non-existent')).not.toThrow();
    });
  });

  describe('Plugin Listing', () => {
    it('should list summoned plugins', async () => {
      const mockPlugin1: Plugin = {
        name: 'plugin1',
        version: '1.0.0',
        description: 'Plugin 1',
        execute: jest.fn()
      };

      const mockPlugin2: Plugin = {
        name: 'plugin2',
        version: '1.0.0',
        description: 'Plugin 2',
        execute: jest.fn()
      };

      jest.spyOn(summoner as any, 'loadPlugin')
        .mockResolvedValueOnce(mockPlugin1)
        .mockResolvedValueOnce(mockPlugin2);

      await summoner.summon('plugin1');
      await summoner.summon('plugin2');

      const summoned = summoner.listSummoned();
      expect(summoned).toHaveLength(2);
      expect(summoned[0].name).toBe('plugin1');
      expect(summoned[1].name).toBe('plugin2');
    });

    it('should return empty array when no plugins summoned', () => {
      expect(summoner.listSummoned()).toEqual([]);
    });
  });
});
