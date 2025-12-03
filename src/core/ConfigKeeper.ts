/**
 * ConfigKeeper - Configuration management for the Haunted CLI Framework
 */

import { promises as fs } from 'fs';
import { Config, LogLevel, ConfigSource } from '../types';
import { validateConfig } from '../utils/validators';
import { GHOST_SMALL, SKULL_SMALL, SPIRIT_SMALL } from '../utils/ascii-art';

export class ConfigKeeper {
  private config: Config;
  private configSources: Map<string, ConfigSource>;

  constructor() {
    this.config = this.generateDefault();
    this.configSources = new Map();
  }

  generateDefault(): Config {
    return {
      ghostMode: false,
      verbosity: LogLevel.INFO,
      pluginPaths: ['./plugins', './node_modules'],
      resurrectionHistorySize: 10,
      theme: {
        colors: {
          info: 'cyan',
          warn: 'yellow',
          error: 'red',
          success: 'green'
        },
        symbols: {
          ghost: GHOST_SMALL,
          skull: SKULL_SMALL,
          spirit: SPIRIT_SMALL
        }
      }
    };
  }

  async load(path?: string): Promise<void> {
    if (path) {
      try {
        const content = await fs.readFile(path, 'utf-8');
        const fileConfig = JSON.parse(content);
        this.merge(fileConfig, ConfigSource.FILE);
      } catch (error) {
        throw new Error(`Failed to load config from ${path}: ${error}`);
      }
    }

    this.loadFromEnv();
  }

  private loadFromEnv(): void {
    const envConfig: Partial<Config> = {};
    
    if (process.env.HAUNTED_GHOST_MODE) {
      envConfig.ghostMode = process.env.HAUNTED_GHOST_MODE === 'true';
    }
    
    if (process.env.HAUNTED_VERBOSITY) {
      envConfig.verbosity = parseInt(process.env.HAUNTED_VERBOSITY) as LogLevel;
    }

    this.merge(envConfig, ConfigSource.ENV);
  }

  merge(partial: Partial<Config>, source: ConfigSource): void {
    validateConfig(partial);
    
    Object.keys(partial).forEach(key => {
      this.config[key] = partial[key];
      this.configSources.set(key, source);
    });
  }

  get<T = any>(key: string): T {
    return this.config[key] as T;
  }

  set(key: string, value: any, source: ConfigSource = ConfigSource.CLI): void {
    this.config[key] = value;
    this.configSources.set(key, source);
  }

  getAll(): Config {
    return { ...this.config };
  }

  validate(): boolean {
    return validateConfig(this.config);
  }
}
