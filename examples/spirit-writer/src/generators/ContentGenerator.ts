/**
 * ContentGenerator - Generates content using templates and AI
 */

import { HauntedFramework } from 'haunted-cli-framework';
import { Template } from '../engines/TemplateEngine';

export interface GenerationOptions {
  topic?: string;
  tone?: string;
  length?: string;
}

export class ContentGenerator {
  constructor(private framework: HauntedFramework) {}

  async generate(template: Template, options: GenerationOptions): Promise<string> {
    // Capture state for resurrection
    this.framework.resurrector.captureState('before-generation', {
      template: template.name,
      options,
      timestamp: Date.now()
    });

    const data = await this.generateTemplateData(template, options);
    const content = this.compileTemplate(template, data);

    this.framework.resurrector.captureState('after-generation', {
      template: template.name,
      options,
      contentLength: content.length,
      timestamp: Date.now()
    });

    return content;
  }

  private async generateTemplateData(
    template: Template,
    options: GenerationOptions
  ): Promise<Record<string, any>> {
    const data: Record<string, any> = {};

    // Generate content for each variable
    for (const variable of template.variables) {
      data[variable] = await this.generateVariable(variable, options);
    }

    return data;
  }

  private async generateVariable(
    variable: string,
    options: GenerationOptions
  ): Promise<string> {
    // Simulate AI generation with spooky content
    const generators: Record<string, () => string> = {
      title: () => `The Haunting of ${options.topic || 'Unknown'}`,
      author: () => 'The Phantom Scribe',
      content: () => this.generateSpookyContent(options),
      conclusion: () => 'And so the spirits rest... for now.',
      location: () => this.randomChoice(['an abandoned mansion', 'a foggy graveyard', 'a cursed forest']),
      character: () => this.randomChoice(['a restless ghost', 'a mysterious stranger', 'a brave soul']),
      plot: () => this.generatePlot(options),
      subject: () => options.topic || 'darkness',
      line1: () => 'Where whispers echo through the night,',
      line2: () => 'And shadows dance in pale moonlight,',
      line3: () => 'The spirits call with voices bright,'
    };

    return generators[variable] ? generators[variable]() : `[${variable}]`;
  }

  private generateSpookyContent(options: GenerationOptions): string {
    const tone = options.tone || 'spooky';
    const length = options.length || 'medium';
    
    const paragraphs = length === 'short' ? 1 : length === 'long' ? 3 : 2;
    const content: string[] = [];

    for (let i = 0; i < paragraphs; i++) {
      content.push(this.generateParagraph(tone));
    }

    return content.join('\n\n');
  }

  private generateParagraph(tone: string): string {
    const sentences = [
      'The wind howled through the empty corridors.',
      'Shadows danced on the walls, telling tales of forgotten souls.',
      'A chill ran down the spine of anyone who dared enter.',
      'The spirits whispered secrets from beyond the veil.',
      'Time seemed to stand still in this haunted place.'
    ];

    return this.randomChoice(sentences);
  }

  private generatePlot(options: GenerationOptions): string {
    return `One fateful night, strange things began to happen. The ${options.topic || 'mystery'} deepened with each passing hour, and nothing would ever be the same again.`;
  }

  private randomChoice<T>(array: T[]): T {
    return array[Math.floor(Math.random() * array.length)];
  }

  private compileTemplate(template: Template, data: Record<string, any>): string {
    let content = template.content;
    
    for (const [key, value] of Object.entries(data)) {
      const regex = new RegExp(`\\{\\{${key}\\}\\}`, 'g');
      content = content.replace(regex, value);
    }

    return content;
  }

  async interactive(): Promise<string> {
    // Simplified interactive mode
    this.framework.logger.info('Interactive mode - generating sample content...');
    
    const template = {
      name: 'interactive',
      description: 'Interactive content',
      content: '# {{title}}\n\n{{content}}',
      variables: ['title', 'content']
    };

    return this.generate(template, {
      topic: 'The Spirit Realm',
      tone: 'mysterious',
      length: 'medium'
    });
  }
}
