/**
 * GraveyardCleaner - Removes dead code with resurrection backup
 */

import { promises as fs } from 'fs';
import * as path from 'path';
import { HauntedFramework } from 'haunted-cli-framework';

export interface CleanupResult {
  removed: number;
  files: string[];
}

export class GraveyardCleaner {
  constructor(private framework: HauntedFramework) {}

  async cleanup(targetPath: string, patterns: string[], dryRun: boolean): Promise<CleanupResult> {
    // Capture state before cleanup for resurrection
    this.framework.resurrector.captureState('before-cleanup', {
      path: targetPath,
      patterns,
      timestamp: Date.now()
    });

    const files = await this.findFiles(targetPath);
    let totalRemoved = 0;
    const modifiedFiles: string[] = [];

    for (const file of files) {
      const removed = await this.cleanFile(file, patterns, dryRun);
      if (removed > 0) {
        totalRemoved += removed;
        modifiedFiles.push(file);
      }
    }

    // Capture state after cleanup
    this.framework.resurrector.captureState('after-cleanup', {
      path: targetPath,
      patterns,
      removed: totalRemoved,
      files: modifiedFiles,
      timestamp: Date.now()
    });

    return {
      removed: totalRemoved,
      files: modifiedFiles
    };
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
    return ['node_modules', 'dist', 'build', '.git'].includes(name);
  }

  private isCodeFile(name: string): boolean {
    const extensions = ['.ts', '.js', '.tsx', '.jsx'];
    return extensions.some(ext => name.endsWith(ext));
  }

  private async cleanFile(filePath: string, patterns: string[], dryRun: boolean): Promise<number> {
    try {
      const content = await fs.readFile(filePath, 'utf-8');
      const lines = content.split('\n');
      let removed = 0;

      const cleanedLines = lines.filter(line => {
        const shouldRemove = patterns.some(pattern => line.includes(pattern));
        if (shouldRemove) {
          removed++;
          this.framework.logger.debug(`Removing from ${filePath}: ${line.trim()}`);
        }
        return !shouldRemove;
      });

      if (removed > 0 && !dryRun) {
        await fs.writeFile(filePath, cleanedLines.join('\n'), 'utf-8');
      }

      return removed;
    } catch (error) {
      this.framework.logger.warn(`Cannot clean file ${filePath}`);
      return 0;
    }
  }
}
