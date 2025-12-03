/**
 * TemplateEngine - Manages content templates
 */

import { promises as fs } from 'fs';
import * as path from 'path';
import Handlebars from 'handlebars';
import { HauntedFramework } from 'haunted-cli-framework';

export interface Template {
  name: string;
  description: string;
  content: string;
  variables: string[];
}

export class TemplateEngine {
  private templatesPath: string;

  constructor(private framework: HauntedFramework) {
    this.templatesPath = path.join(__dirname, '../../templates');
  }

  async loadTemplate(name: string): Promise<Template> {
    try {
      const templatePath = path.join(this.templatesPath, `${name}.hbs`);
      const content = await fs.readFile(templatePath, 'utf-8');
      
      return {
        name,
        description: this.getTemplateDescription(name),
        content,
        variables: this.extractVariables(content)
      };
    } catch (error) {
      // Return built-in template if file not found
      return this.getBuiltInTemplate(name);
    }
  }

  private getBuiltInTemplate(name: string): Template {
    const templates: Record<string, Template> = {
      'blog-post': {
        name: 'blog-post',
        description: 'A spooky blog post',
        content: `# {{title}}

*By the spirits of {{author}}*

{{content}}

## Conclusion

{{conclusion}}`,
        variables: ['title', 'author', 'content', 'conclusion']
      },
      'story': {
        name: 'story',
        description: 'A haunting short story',
        content: `Once upon a midnight dreary, in {{location}}, there lived {{character}}.

{{plot}}

The end... or is it?`,
        variables: ['location', 'character', 'plot']
      },
      'poem': {
        name: 'poem',
        description: 'A dark poem',
        content: `In shadows deep where {{subject}} lies,
{{line1}}
{{line2}}
{{line3}}
Forever haunting mortal eyes.`,
        variables: ['subject', 'line1', 'line2', 'line3']
      }
    };

    if (templates[name]) {
      return templates[name];
    }

    throw new Error(`Template '${name}' not found`);
  }

  private getTemplateDescription(name: string): string {
    const descriptions: Record<string, string> = {
      'blog-post': 'A spooky blog post',
      'story': 'A haunting short story',
      'poem': 'A dark poem',
      'article': 'A mysterious article'
    };
    return descriptions[name] || 'Custom template';
  }

  private extractVariables(content: string): string[] {
    const regex = /\{\{(\w+)\}\}/g;
    const variables: string[] = [];
    let match;

    while ((match = regex.exec(content)) !== null) {
      if (!variables.includes(match[1])) {
        variables.push(match[1]);
      }
    }

    return variables;
  }

  async listTemplates(): Promise<Template[]> {
    const builtIn = ['blog-post', 'story', 'poem'];
    return Promise.all(builtIn.map(name => this.loadTemplate(name)));
  }

  compile(template: Template, data: Record<string, any>): string {
    const compiled = Handlebars.compile(template.content);
    return compiled(data);
  }
}
