/**
 * Plugin interface and base types
 */

import { Plugin as IPlugin, CommandDefinition } from '../types';

export { IPlugin as Plugin, CommandDefinition };

export abstract class BasePlugin implements IPlugin {
  abstract name: string;
  abstract version: string;
  abstract description: string;
  
  dependencies?: string[];
  commands?: CommandDefinition[];

  async init?(framework: any): Promise<void> {
    // Optional initialization
  }

  abstract execute(args: any): Promise<any>;

  async cleanup?(): Promise<void> {
    // Optional cleanup
  }
}
