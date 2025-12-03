#!/usr/bin/env node

/**
 * CLI entry point for the Haunted CLI Framework
 */

import { Command } from 'commander';
import { HauntedFramework } from './core/HauntedFramework';
import { HAUNTED_BANNER } from './utils/ascii-art';
import { LogLevel } from './types';

const program = new Command();
const framework = new HauntedFramework();

program
  .name('haunted')
  .description('👻 A spooky CLI framework with supernatural powers')
  .version('1.0.0')
  .option('-g, --ghost-mode', 'Enable ghost mode (silent execution)')
  .option('-v, --verbose', 'Enable verbose output')
  .option('-c, --config <path>', 'Path to config file')
  .hook('preAction', async (thisCommand) => {
    const opts = thisCommand.opts();
    
    await framework.initialize(opts.config);
    
    if (opts.ghostMode) {
      framework.enableGhostMode();
    }
    
    if (opts.verbose) {
      framework.config.set('verbosity', LogLevel.DEBUG);
      framework.logger.setVerbosity(LogLevel.DEBUG);
    }
    
    if (!opts.ghostMode) {
      framework.logger.banner(HAUNTED_BANNER);
    }
  });

program
  .command('summon <plugin>')
  .description('Summon and execute a plugin')
  .action(async (plugin: string) => {
    try {
      framework.logger.info(`Summoning ${plugin}...`);
      const result = await framework.execute(plugin, {});
      framework.logger.success(`${plugin} executed successfully`);
      if (result) {
        console.log(result);
      }
    } catch (error) {
      framework.logger.error(`Failed to summon ${plugin}`);
      process.exit(1);
    }
  });

program
  .command('resurrect')
  .description('Undo the last operation')
  .option('-s, --steps <number>', 'Number of steps to go back', '1')
  .action(async (options) => {
    try {
      const steps = parseInt(options.steps);
      framework.logger.info(`Resurrecting ${steps} step(s)...`);
      const snapshot = await framework.resurrector.resurrect(steps);
      framework.logger.success('State resurrected successfully');
      console.log(snapshot);
    } catch (error) {
      framework.logger.error(`Resurrection failed: ${error}`);
      process.exit(1);
    }
  });

program
  .command('history')
  .description('Show resurrection history')
  .action(() => {
    const snapshots = framework.resurrector.listSnapshots();
    if (snapshots.length === 0) {
      framework.logger.info('No history available');
    } else {
      console.table(snapshots);
    }
  });

program
  .command('list-plugins')
  .description('List available plugins')
  .action(async () => {
    const plugins = await framework.summoner.discoverPlugins();
    framework.logger.info('Available plugins:');
    plugins.forEach(p => console.log(`  - ${p}`));
  });

program.parse();
