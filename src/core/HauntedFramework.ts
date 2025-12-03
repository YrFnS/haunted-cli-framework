/**
 * HauntedFramework - Main orchestrator for the Haunted CLI Framework
 */

import { Config } from '../types';
import { SpectralLogger } from './SpectralLogger';
import { ConfigKeeper } from './ConfigKeeper';
import { ResurrectionEngine } from './ResurrectionEngine';
import { PluginSummoner } from './PluginSummoner';

export class HauntedFramework {
  public config: ConfigKeeper;
  public logger: SpectralLogger;
  public resurrector: ResurrectionEngine;
  public summoner: PluginSummoner;
  private ghostMode: boolean;

  constructor() {
    this.config = new ConfigKeeper();
    this.logger = new SpectralLogger();
    this.resurrector = new ResurrectionEngine();
    this.summoner = new PluginSummoner([], this);
    this.ghostMode = false;
  }

  async initialize(configPath?: string): Promise<void> {
    await this.config.load(configPath);
    
    const cfg = this.config.getAll();
    this.ghostMode = cfg.ghostMode;
    this.logger.setVerbosity(cfg.verbosity);
    this.logger.setGhostMode(cfg.ghostMode);
    
    this.resurrector = new ResurrectionEngine(cfg.resurrectionHistorySize);
    this.summoner = new PluginSummoner(cfg.pluginPaths, this);
    
    await this.resurrector.restore();
  }

  enableGhostMode(): void {
    this.ghostMode = true;
    this.logger.setGhostMode(true);
    this.config.set('ghostMode', true);
  }

  disableGhostMode(): void {
    this.ghostMode = false;
    this.logger.setGhostMode(false);
    this.config.set('ghostMode', false);
  }

  isGhostMode(): boolean {
    return this.ghostMode;
  }

  async execute(command: string, args: any = {}): Promise<any> {
    this.resurrector.captureState(`before-${command}`, { command, args });
    
    try {
      const result = await this.summoner.executePlugin(command, args);
      this.resurrector.captureState(`after-${command}`, { command, args, result });
      return result;
    } catch (error) {
      this.logger.error(`Failed to execute ${command}: ${error}`);
      throw error;
    }
  }

  async shutdown(): Promise<void> {
    await this.resurrector.persist();
    
    const summonedPlugins = this.summoner.listSummoned();
    for (const plugin of summonedPlugins) {
      this.summoner.banish(plugin.name);
    }
  }
}
