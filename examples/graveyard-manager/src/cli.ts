#!/usr/bin/env node

/**
 * Graveyard Manager - CLI for managing dead code and services
 */

import { Command } from 'commander';
import { HauntedFramework } from 'haunted-cli-framework';
import { DeadCodeScanner } from './scanners/DeadCodeScanner';
import { ServiceHealthChecker } from './checkers/ServiceHealthChecker';
import { GraveyardCleaner } from './cleaners/GraveyardCleaner';
import { GraveyardReporter } from './reporters/GraveyardReporter';

const program = new Command();
const framework = new HauntedFramework();

program
  .name('graveyard')
  .description('💀 Manage your dead code and services')
  .version('1.0.0')
  .option('-g, --ghost-mode', 'Silent execution for CI/CD')
  .hook('preAction', async (cmd) => {
    await framework.initialize();
    if (cmd.opts().ghostMode) {
      framework.enableGhostMode();
    }
  });

program
  .command('scan <path>')
  .description('Scan for dead code in a directory')
  .option('--patterns <patterns>', 'Comma-separated patterns to look for', '@deprecated,TODO:REMOVE,FIXME:DELETE')
  .action(async (path: string, options) => {
    const scanner = new DeadCodeScanner(framework);
    const patterns = options.patterns.split(',');
    
    framework.logger.info(`Scanning ${path} for dead code...`);
    const spinner = framework.logger.spinner('Excavating the codebase...');
    
    try {
      const results = await scanner.scan(path, patterns);
      spinner.succeed('Scan complete');
      
      framework.logger.success(`Found ${results.length} dead code locations`);
      console.table(results.map(r => ({
        File: r.file,
        Line: r.line,
        Pattern: r.pattern,
        Preview: r.preview.substring(0, 50) + '...'
      })));
    } catch (error) {
      spinner.fail('Scan failed');
      framework.logger.error(`${error}`);
      process.exit(1);
    }
  });

program
  .command('health-check')
  .description('Check health of configured services')
  .option('--config <path>', 'Path to services config', './graveyard.config.json')
  .action(async (options) => {
    const checker = new ServiceHealthChecker(framework);
    
    framework.logger.info('Checking service vitals...');
    const spinner = framework.logger.spinner('Summoning service spirits...');
    
    try {
      const results = await checker.checkAll(options.config);
      spinner.succeed('Health check complete');
      
      const alive = results.filter(r => r.alive).length;
      const dead = results.filter(r => !r.alive).length;
      
      framework.logger.success(`${alive} services alive, ${dead} services dead`);
      console.table(results.map(r => ({
        Service: r.name,
        Status: r.alive ? '✅ Alive' : '💀 Dead',
        URL: r.url,
        Response: r.responseTime ? `${r.responseTime}ms` : 'N/A'
      })));
    } catch (error) {
      spinner.fail('Health check failed');
      framework.logger.error(`${error}`);
      process.exit(1);
    }
  });

program
  .command('cleanup <path>')
  .description('Remove dead code (with resurrection backup)')
  .option('--dry-run', 'Show what would be removed without doing it')
  .option('--patterns <patterns>', 'Patterns to clean', '@deprecated')
  .action(async (path: string, options) => {
    const cleaner = new GraveyardCleaner(framework);
    const patterns = options.patterns.split(',');
    
    if (options.dryRun) {
      framework.logger.info('DRY RUN - No files will be modified');
    }
    
    framework.logger.info(`Cleaning ${path}...`);
    const spinner = framework.logger.spinner('Laying code to rest...');
    
    try {
      const results = await cleaner.cleanup(path, patterns, options.dryRun);
      spinner.succeed('Cleanup complete');
      
      framework.logger.success(`Removed ${results.removed} dead code blocks`);
      if (!options.dryRun) {
        framework.logger.info('Use "graveyard resurrect" to undo if needed');
      }
    } catch (error) {
      spinner.fail('Cleanup failed');
      framework.logger.error(`${error}`);
      process.exit(1);
    }
  });

program
  .command('report')
  .description('Generate graveyard report')
  .option('--format <format>', 'Output format (table, json, markdown)', 'table')
  .action(async (options) => {
    const reporter = new GraveyardReporter(framework);
    
    framework.logger.info('Generating graveyard report...');
    
    try {
      const report = await reporter.generate(options.format);
      console.log(report);
    } catch (error) {
      framework.logger.error(`${error}`);
      process.exit(1);
    }
  });

program
  .command('resurrect')
  .description('Undo last cleanup operation')
  .action(async () => {
    framework.logger.info('Resurrecting previous state...');
    
    try {
      const snapshot = await framework.resurrector.resurrect(1);
      if (snapshot) {
        framework.logger.success('State resurrected successfully');
        console.log(snapshot);
      } else {
        framework.logger.warn('No state to resurrect');
      }
    } catch (error) {
      framework.logger.error(`${error}`);
      process.exit(1);
    }
  });

program.parse();
