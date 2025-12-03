/**
 * PluginSummoner - Plugin discovery, loading, and lifecycle management
 */

import { promises as fs } from 'fs';
import * as path from 'path';
import { Plugin } from '../types';

export class PluginSummoner {
  private plugins: Map<string, Plugin>;
  private pluginPaths: string[];
  private framework: any;

  constructor(pluginPaths: string[], framework: any) {
    this.plugins = new Map();
    this.pluginPaths = pluginPaths;
    this.framework = framework;
  }

  async summon(pluginName: string): Promise<Plugin> {
    if (this.plugins.has(pluginName)) {
      return this.plugins.get(pluginName)!;
    }

    const plugin = await this.loadPlugin(pluginName);
    
    if (plugin.init) {
      await plugin.init(this.framework);
    }

    this.plugins.set(pluginName, plugin);
    return plugin;
  }

  private async loadPlugin(pluginName: string): Promise<Plugin> {
    for (const basePath of this.pluginPaths) {
      try {
        const pluginPath = path.resolve(basePath, pluginName);
        const pluginModule = await import(pluginPath);
        const plugin = pluginModule.default || pluginModule;
        
        if (this.isValidPlugin(plugin)) {
          return plugin;
        }
      } catch (error) {
        continue;
      }
    }

    throw new Error(`Plugin '${pluginName}' not found in any plugin path`);
  }

  private isValidPlugin(obj: any): obj is Plugin {
    return (
      obj &&
      typeof obj.name === 'string' &&
      typeof obj.version === 'string' &&
      typeof obj.execute === 'function'
    );
  }

  banish(pluginName: string): void {
    const plugin = this.plugins.get(pluginName);
    
    if (plugin && plugin.cleanup) {
      plugin.cleanup();
    }

    this.plugins.delete(pluginName);
  }

  listSummoned(): Plugin[] {
    return Array.from(this.plugins.values());
  }

  async executePlugin(name: string, args: any): Promise<any> {
    const plugin = await this.summon(name);
    return plugin.execute(args);
  }

  async discoverPlugins(): Promise<string[]> {
    const discovered: string[] = [];

    for (const basePath of this.pluginPaths) {
      try {
        const entries = await fs.readdir(basePath, { withFileTypes: true });
        
        for (const entry of entries) {
          if (entry.isDirectory() || entry.name.endsWith('.js') || entry.name.endsWith('.ts')) {
            discovered.push(entry.name.replace(/\.(js|ts)$/, ''));
          }
        }
      } catch (error) {
        continue;
      }
    }

    return discovered;
  }
}
