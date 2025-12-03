/**
 * GraveyardReporter - Generates reports of graveyard activity
 */

import { HauntedFramework } from 'haunted-cli-framework';

export class GraveyardReporter {
  constructor(private framework: HauntedFramework) {}

  async generate(format: string): Promise<string> {
    const snapshots = this.framework.resurrector.listSnapshots();
    
    switch (format) {
      case 'json':
        return this.generateJson(snapshots);
      case 'markdown':
        return this.generateMarkdown(snapshots);
      default:
        return this.generateTable(snapshots);
    }
  }

  private generateJson(snapshots: any[]): string {
    return JSON.stringify({
      graveyard: {
        totalOperations: snapshots.length,
        snapshots: snapshots
      }
    }, null, 2);
  }

  private generateMarkdown(snapshots: any[]): string {
    let md = '# 💀 Graveyard Report\n\n';
    md += `**Total Operations**: ${snapshots.length}\n\n`;
    md += '## History\n\n';
    
    snapshots.forEach((snapshot, index) => {
      md += `### ${index + 1}. ${snapshot.label}\n`;
      md += `- **Time**: ${new Date(snapshot.timestamp).toLocaleString()}\n`;
      md += `- **ID**: ${snapshot.id}\n\n`;
    });

    return md;
  }

  private generateTable(snapshots: any[]): string {
    if (snapshots.length === 0) {
      return '📭 The graveyard is empty - no operations recorded yet';
    }

    console.table(snapshots.map(s => ({
      Label: s.label,
      Time: new Date(s.timestamp).toLocaleString(),
      ID: s.id.substring(0, 12) + '...'
    })));

    return `\n💀 Total operations: ${snapshots.length}`;
  }
}
