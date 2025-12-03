/**
 * Unit tests for Plugin interface
 */

import { BasePlugin } from '../Plugin.interface';

class TestPlugin extends BasePlugin {
  name = 'test-plugin';
  version = '1.0.0';
  description = 'Test plugin';

  async execute(args: any): Promise<any> {
    return { success: true, args };
  }
}

describe('BasePlugin', () => {
  let plugin: TestPlugin;

  beforeEach(() => {
    plugin = new TestPlugin();
  });

  it('should have required properties', () => {
    expect(plugin.name).toBe('test-plugin');
    expect(plugin.version).toBe('1.0.0');
    expect(plugin.description).toBe('Test plugin');
  });

  it('should execute with args', async () => {
    const result = await plugin.execute({ test: 'value' });
    expect(result.success).toBe(true);
    expect(result.args.test).toBe('value');
  });

  it('should have optional init method', () => {
    expect(plugin.init).toBeDefined();
  });

  it('should have optional cleanup method', () => {
    expect(plugin.cleanup).toBeDefined();
  });
});
