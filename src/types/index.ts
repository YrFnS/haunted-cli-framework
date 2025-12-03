/**
 * Core type definitions for the Haunted CLI Framework
 */

export enum LogLevel {
  SILENT = 0,
  ERROR = 1,
  WARN = 2,
  INFO = 3,
  DEBUG = 4
}

export interface ThemeConfig {
  colors: {
    info: string;
    warn: string;
    error: string;
    success: string;
  };
  symbols: {
    ghost: string;
    skull: string;
    spirit: string;
  };
}

export interface Config {
  ghostMode: boolean;
  verbosity: LogLevel;
  pluginPaths: string[];
  resurrectionHistorySize: number;
  theme: ThemeConfig;
  [key: string]: any;
}

export interface StateSnapshot {
  id: string;
  timestamp: number;
  label: string;
  data: any;
  checksum: string;
}

export interface Plugin {
  name: string;
  version: string;
  description: string;
  
  init?(framework: any): Promise<void>;
  execute(args: any): Promise<any>;
  cleanup?(): Promise<void>;
  
  dependencies?: string[];
  commands?: CommandDefinition[];
}

export interface CommandDefinition {
  name: string;
  description: string;
  options?: OptionDefinition[];
  action: (args: any) => Promise<void>;
}

export interface OptionDefinition {
  flags: string;
  description: string;
  defaultValue?: any;
}

export enum ConfigSource {
  DEFAULT = 'default',
  FILE = 'file',
  ENV = 'env',
  CLI = 'cli'
}
