#!/usr/bin/env node

/**
 * Spirit Writer - AI-powered content generation CLI
 */

import { Command } from 'commander';
import { HauntedFramework } from 'haunted-cli-framework';
import { TemplateEngine } from './engines/TemplateEngine';
import { ContentGenerator } from './generators/ContentGenerator';
import { ExportManager } from './exporters/ExportManager';

const program = new Command();
const framework = new HauntedFramework();

program
  .name('spirit-writer')
  .description('✨ Channel creative spirits for content generation')
  .version('1.0.0')
  .option('-g, --ghost-mode', 'Silent execution')
  .hook('preAction', async (cmd) => {
    await framework.initialize();
    if (cmd.opts().ghostMode) {
      framework.enableGhostMode();
    }
  });

program
  .command('summon <template>')
  .description('Generate content from a template')
  .option('--topic <topic>', 'Content topic', 'Haunted Houses')
  .option('--tone <tone>', 'Writing tone', 'spooky')
  .option('--length <length>', 'Content length', 'medium')
  .action(async (template: string, options) => {
    const engine = new TemplateEngine(framework);
    const generator = new ContentGenerator(framework);
    
    framework.logger.info(`Summoning ${template} template...`);
    const spinner = framework.logger.spinner('Channeling creative spirits...');
    
    try {
      const templateData = await engine.loadTemplate(template);
      const content = await generator.generate(templateData, options);
      
      spinner.succeed('Content manifested successfully');
      framework.logger.success('Your content has been summoned:');
      console.log('\n' + content + '\n');
    } catch (error) {
      spinner.fail('Summoning failed');
      framework.logger.error(`${error}`);
      process.exit(1);
    }
  });

program
  .command('conjure')
  .description('Interactive content creation')
  .action(async () => {
    const generator = new ContentGenerator(framework);
    
    framework.logger.info('Entering the spirit realm...');
    
    try {
      const content = await generator.interactive();
      framework.logger.success('Content conjured successfully');
      console.log('\n' + content + '\n');
    } catch (error) {
      framework.logger.error(`${error}`);
      process.exit(1);
    }
  });

program
  .command('ritual')
  .description('Batch content generation')
  .option('--count <number>', 'Number of pieces to generate', '5')
  .option('--template <template>', 'Template to use', 'story')
  .action(async (options) => {
    const engine = new TemplateEngine(framework);
    const generator = new ContentGenerator(framework);
    const count = parseInt(options.count);
    
    framework.logger.info(`Performing ritual to summon ${count} pieces...`);
    const spinner = framework.logger.spinner('Spirits gathering...');
    
    try {
      const templateData = await engine.loadTemplate(options.template);
      const contents: string[] = [];
      
      for (let i = 0; i < count; i++) {
        const content = await generator.generate(templateData, {
          topic: `Story ${i + 1}`,
          tone: 'mysterious'
        });
        contents.push(content);
      }
      
      spinner.succeed(`Ritual complete - ${count} pieces generated`);
      contents.forEach((content, i) => {
        console.log(`\n--- Piece ${i + 1} ---`);
        console.log(content);
      });
    } catch (error) {
      spinner.fail('Ritual failed');
      framework.logger.error(`${error}`);
      process.exit(1);
    }
  });

program
  .command('export <file>')
  .description('Export content to different formats')
  .option('--format <format>', 'Output format (markdown, html, txt)', 'markdown')
  .option('--output <path>', 'Output file path')
  .action(async (file: string, options) => {
    const exporter = new ExportManager(framework);
    
    framework.logger.info(`Exporting ${file} to ${options.format}...`);
    
    try {
      const outputPath = await exporter.export(file, options.format, options.output);
      framework.logger.success(`Exported to ${outputPath}`);
    } catch (error) {
      framework.logger.error(`${error}`);
      process.exit(1);
    }
  });

program
  .command('list-templates')
  .description('Show available templates')
  .action(async () => {
    const engine = new TemplateEngine(framework);
    const templates = await engine.listTemplates();
    
    framework.logger.info('Available templates:');
    templates.forEach(t => {
      console.log(`  ✨ ${t.name} - ${t.description}`);
    });
  });

program.parse();
