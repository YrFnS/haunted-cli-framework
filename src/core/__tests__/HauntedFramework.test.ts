/**
 * Integration tests for HauntedFramework
 */

import { HauntedFramework } from '../HauntedFramework';
import { LogLevel } from '../../types';

describe('HauntedFramework', () => {
  let framework: HauntedFramework;

  beforeEach(() => {
    framework = new HauntedFramework();
  });

  describe('Initialization', () => {
    it('should initialize with default config', async () => {
      await framework.initialize();
      expect(framework.config).toBeDefined();
      expect(framework.logger).toBeDefined();
      expect(framework.resurrector).toBeDefined();
      expect(framework.summoner).toBeDefined();
    });

    it('should not be in ghost mode by default', async () => {
      await framework.initialize();
      expect(framework.isGhostMode()).toBe(false);
    });
  });

  describe('Ghost Mode', () => {
    it('should enable ghost mode', async () => {
      await framework.initialize();
      framework.enableGhostMode();
      expect(framework.isGhostMode()).toBe(true);
    });

    it('should disable ghost mode', async () => {
      await framework.initialize();
      framework.enableGhostMode();
      framework.disableGhostMode();
      expect(framework.isGhostMode()).toBe(false);
    });
  });
});
