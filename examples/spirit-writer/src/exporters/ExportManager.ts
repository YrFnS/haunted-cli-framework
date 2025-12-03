/**
 * ExportManager - Exports content to various formats
 */

import { promises as fs } from 'fs';
import * as path from 'path';
import { HauntedFramework } from 'haunted-cli-framework';

export class ExportManager {
  constructor(private framework: HauntedFramework) {}

  async export(inputFile: string, format: string, outputPath?: string): Promise<string> {
    const content = await this.readContent(inputFile);
    const converted = await this.convert(content, format);
    
    const output = outputPath || this.generateOutputPath(inputFile, format);
    await fs.writeFile(output, converted, 'utf-8');
    
    return output;
  }

  private async readContent(filePath: string): Promise<string> {
    try {
      return await fs.readFile(filePath, 'utf-8');
    } catch (error) {
      throw new Error(`Cannot read file ${filePath}: ${error}`);
    }
  }

  private async convert(content: string, format: string): Promise<string> {
    switch (format.toLowerCase()) {
      case 'html':
        return this.toHtml(content);
      case 'markdown':
      case 'md':
        return this.toMarkdown(content);
      case 'txt':
      case 'text':
        return this.toPlainText(content);
      default:
        throw new Error(`Unsupported format: ${format}`);
    }
  }

  private toHtml(content: string): string {
    // Simple markdown-to-HTML conversion
    let html = content;
    
    // Headers
    html = html.replace(/^# (.+)$/gm, '<h1>$1</h1>');
    html = html.replace(/^## (.+)$/gm, '<h2>$1</h2>');
    html = html.replace(/^### (.+)$/gm, '<h3>$1</h3>');
    
    // Paragraphs
    html = html.replace(/\n\n/g, '</p><p>');
    html = `<p>${html}</p>`;
    
    // Wrap in HTML
    return `<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8">
  <title>Spirit Writer Export</title>
  <style>
    body { font-family: Georgia, serif; max-width: 800px; margin: 50px auto; padding: 20px; }
    h1 { color: #4a0e4e; }
    h2 { color: #6a1b9a; }
  </style>
</head>
<body>
  ${html}
</body>
</html>`;
  }

  private toMarkdown(content: string): string {
    // Already markdown, just ensure proper formatting
    return content;
  }

  private toPlainText(content: string): string {
    // Strip markdown formatting
    let text = content;
    text = text.replace(/^#+\s+/gm, '');
    text = text.replace(/\*\*(.+?)\*\*/g, '$1');
    text = text.replace(/\*(.+?)\*/g, '$1');
    text = text.replace(/\[(.+?)\]\(.+?\)/g, '$1');
    return text;
  }

  private generateOutputPath(inputFile: string, format: string): string {
    const parsed = path.parse(inputFile);
    const extension = format === 'html' ? '.html' : format === 'txt' ? '.txt' : '.md';
    return path.join(parsed.dir, `${parsed.name}${extension}`);
  }
}
