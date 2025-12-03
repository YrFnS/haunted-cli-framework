/**
 * Unit tests for validators
 */

import { validateConfig, generateChecksum } from '../validators';
import { LogLevel } from '../../types';

describe('Validators', () => {
  describe('validateConfig', () => {
    it('should validate correct config', () => {
      const config = {
        ghostMode: true,
        verbosity: LogLevel.INFO,
        resurrectionHistorySize: 10,
        pluginPaths: ['./plugins']
      };
      expect(validateConfig(config)).toBe(true);
    });

    it('should throw error for invalid verbosity', () => {
      const config = { verbosity: 999 };
      expect(() => validateConfig(config)).toThrow('Invalid verbosity level');
    });

    it('should throw error for negative history size', () => {
      const config = { resurrectionHistorySize: -5 };
      expect(() => validateConfig(config)).toThrow('must be non-negative');
    });

    it('should throw error for non-array plugin paths', () => {
      const config = { pluginPaths: 'not-an-array' as any };
      expect(() => validateConfig(config)).toThrow('must be an array');
    });

    it('should accept empty config', () => {
      expect(validateConfig({})).toBe(true);
    });
  });

  describe('generateChecksum', () => {
    it('should generate checksum for data', () => {
      const checksum = generateChecksum({ foo: 'bar' });
      expect(checksum).toBeDefined();
      expect(typeof checksum).toBe('string');
    });

    it('should generate same checksum for same data', () => {
      const data = { test: 'value' };
      const checksum1 = generateChecksum(data);
      const checksum2 = generateChecksum(data);
      expect(checksum1).toBe(checksum2);
    });

    it('should generate different checksums for different data', () => {
      const checksum1 = generateChecksum({ a: 1 });
      const checksum2 = generateChecksum({ b: 2 });
      expect(checksum1).not.toBe(checksum2);
    });

    it('should handle complex objects', () => {
      const data = {
        nested: { deep: { value: 'test' } },
        array: [1, 2, 3],
        bool: true
      };
      const checksum = generateChecksum(data);
      expect(checksum).toBeDefined();
    });
  });
});
