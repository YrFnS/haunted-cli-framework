/**
 * Unit tests for ConfigKeeper
 */

import { ConfigKeeper } from '../ConfigKeeper';
import { LogLevel, ConfigSource } from '../../types';
import { promises as fs } from 'fs';

jest.mock('fs', () => ({
  promises: {
    readFile: jest.fn()
  }
}));

describe('ConfigKeeper', () => {
  let keeper: ConfigKeeper;

  beforeEach(() => {
    keeper = new ConfigKeeper();
    jest.clearAllMocks();
    delete process.env.HAUNTED_GHOST_MODE;
    delete process.env.HAUNTED_VERBOSITY;
  });

  describe('Default Configuration', () => {
    it('should generate default config', () => {
      const config = keeper.generateDefault();
      expect(config.ghostMode).toBe(false);
      expect(config.verbosity).toBe(LogLevel.INFO);
      expect(config.resurrectionHistorySize).toBe(10);
      expect(config.pluginPaths).toEqual(['./plugins', './node_modules']);
    });

    it('should have theme configuration', () => {
      const config = keeper.generateDefault();
      expect(config.theme).toBeDefined();
      expect(config.theme.colors).toBeDefined();
      expect(config.theme.symbols).toBeDefined();
    });
  });

  describe('Configuration Loading', () => {
    it('should load config from file', async () => {
      const mockConfig = {
        ghostMode: true,
        verbosity: LogLevel.DEBUG
      };
      
      (fs.readFile as jest.Mock).mockResolvedValue(JSON.stringify(mockConfig));
      
      await keeper.load('test-config.json');
      expect(keeper.get('ghostMode')).toBe(true);
      expect(keeper.get('verbosity')).toBe(LogLevel.DEBUG);
    });

    it('should throw error for invalid config file', async () => {
      (fs.readFile as jest.Mock).mockRejectedValue(new Error('File not found'));
      
      await expect(keeper.load('invalid.json')).rejects.toThrow();
    });

    it('should load without file path', async () => {
      await keeper.load();
      expect(keeper.get('ghostMode')).toBe(false);
    });
  });

  describe('Environment Variables', () => {
    it('should load ghost mode from env', async () => {
      process.env.HAUNTED_GHOST_MODE = 'true';
      await keeper.load();
      expect(keeper.get('ghostMode')).toBe(true);
    });

    it('should load verbosity from env', async () => {
      process.env.HAUNTED_VERBOSITY = String(LogLevel.DEBUG);
      await keeper.load();
      expect(keeper.get('verbosity')).toBe(LogLevel.DEBUG);
    });

    it('should handle false ghost mode env', async () => {
      process.env.HAUNTED_GHOST_MODE = 'false';
      await keeper.load();
      expect(keeper.get('ghostMode')).toBe(false);
    });
  });

  describe('Configuration Precedence', () => {
    it('should prioritize CLI over ENV', () => {
      keeper.set('ghostMode', true, ConfigSource.CLI);
      keeper.merge({ ghostMode: false }, ConfigSource.ENV);
      expect(keeper.get('ghostMode')).toBe(false);
    });

    it('should allow CLI to override file config', () => {
      keeper.merge({ ghostMode: false }, ConfigSource.FILE);
      keeper.set('ghostMode', true, ConfigSource.CLI);
      expect(keeper.get('ghostMode')).toBe(true);
    });
  });

  describe('Get and Set', () => {
    it('should get config value', () => {
      keeper.set('testKey', 'testValue');
      expect(keeper.get('testKey')).toBe('testValue');
    });

    it('should set config value', () => {
      keeper.set('newKey', 'newValue');
      expect(keeper.get('newKey')).toBe('newValue');
    });

    it('should get all config', () => {
      const config = keeper.getAll();
      expect(config).toBeDefined();
      expect(config.ghostMode).toBeDefined();
      expect(config.verbosity).toBeDefined();
    });

    it('should return copy of config in getAll', () => {
      const config1 = keeper.getAll();
      config1.ghostMode = true;
      const config2 = keeper.getAll();
      expect(config2.ghostMode).toBe(false);
    });
  });

  describe('Validation', () => {
    it('should validate correct config', () => {
      expect(keeper.validate()).toBe(true);
    });

    it('should validate after merging', () => {
      keeper.merge({ ghostMode: true }, ConfigSource.FILE);
      expect(keeper.validate()).toBe(true);
    });
  });

  describe('Merge', () => {
    it('should merge partial config', () => {
      keeper.merge({ ghostMode: true }, ConfigSource.FILE);
      expect(keeper.get('ghostMode')).toBe(true);
      expect(keeper.get('verbosity')).toBe(LogLevel.INFO);
    });

    it('should merge multiple values', () => {
      keeper.merge({
        ghostMode: true,
        verbosity: LogLevel.DEBUG,
        resurrectionHistorySize: 20
      }, ConfigSource.FILE);
      
      expect(keeper.get('ghostMode')).toBe(true);
      expect(keeper.get('verbosity')).toBe(LogLevel.DEBUG);
      expect(keeper.get('resurrectionHistorySize')).toBe(20);
    });
  });
});
