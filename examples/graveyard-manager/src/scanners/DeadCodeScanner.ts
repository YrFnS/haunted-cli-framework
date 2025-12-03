/**
 * DeadCodeScanner - Finds deprecated and dead code
 */

import { promises as fs } from 'fs';
import * as path from 'path';
import { HauntedFramework } from 'haunted-cli-framework';

export interface DeadCodeResult {
  file: string;
  line: number;
  pattern: string;
  preview: string;
}

export class DeadCodeScanner {
  constructor(private framework: HauntedFramework) {}

  async scan(targetPath: string, patterns: string[]): Promise<DeadCodeResult[]> {
    const results: DeadCodeResult[] = [];
    const files = await this.findFiles(targetPath);

    for (const file of files) {
      const fileResults = await this.scanFile(file, patterns);
      results.push(...fileResults);
    }

    return results;
  }

  private async findFiles(dir: string): Promise<string[]> {
    const files: string[] = [];
    
    try {
      const entries = await fs.readdir(dir, { withFileTypes: true });
      
      for (const entry of entries) {
        const fullPath = path.join(dir, entry.name);
        
        if (entry.isDirectory() && !this.shouldSkipDir(entry.name)) {
          const subFiles = await this.findFiles(fullPath);
          files.push(...subFiles);
        } else if (entry.isFile() && this.isCodeFile(entry.name)) {
          files.push(fullPath);
        }
      }
    } catch (error) {
      this.framework.logger.warn(`Cannot read directory ${dir}`);
    }

    return files;
  }

  private shouldSkipDir(name: string): boolean {
    const skipDirs = ['node_modules', 'dist', 'build', '.git', 'coverage'];
    return skipDirs.includes(name);
  }

  private isCodeFile(name: string): boolean {
    const extensions = ['.ts', '.js', '.tsx', '.jsx', '.py', '.java', '.go', '.rs'];
    return extensions.some(ext => name.endsWith(ext));
  }

  private async scanFile(filePath: string, patterns: string[]): Promise<DeadCodeResult[]> {
    const results: DeadCodeResult[] = [];
    
    try {
      const content = await fs.readFile(filePath, 'utf-8');
      const lines = content.split('\n');

      lines.forEach((line, index) => {
        for (const pattern of patterns) {
          if (line.includes(pattern)) {
            results.push({
              file: filePath,
              line: index + 1,
              pattern,
              preview: line.trim()
            });
          }
        }
      });
    } catch (error) {
      this.framework.logger.debug(`Cannot read file ${filePath}`);
    }

    return results;
  }
}
