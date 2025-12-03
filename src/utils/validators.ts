/**
 * Validation utilities for the Haunted CLI Framework
 */

import { Config, LogLevel } from '../types';

export function validateConfig(config: Partial<Config>): boolean {
  if (config.verbosity !== undefined) {
    if (!Object.values(LogLevel).includes(config.verbosity)) {
      throw new Error(`Invalid verbosity level: ${config.verbosity}`);
    }
  }

  if (config.resurrectionHistorySize !== undefined) {
    if (config.resurrectionHistorySize < 0) {
      throw new Error('Resurrection history size must be non-negative');
    }
  }

  if (config.pluginPaths !== undefined) {
    if (!Array.isArray(config.pluginPaths)) {
      throw new Error('Plugin paths must be an array');
    }
  }

  return true;
}

export function generateChecksum(data: any): string {
  const str = JSON.stringify(data);
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    const char = str.charCodeAt(i);
    hash = ((hash << 5) - hash) + char;
    hash = hash & hash;
  }
  return hash.toString(16);
}
