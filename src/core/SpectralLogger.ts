/**
 * SpectralLogger - Themed console output for the Haunted CLI Framework
 */

import chalk from 'chalk';
import ora, { Ora } from 'ora';
import { LogLevel, ThemeConfig } from '../types';
import { GHOST_SMALL, SKULL_SMALL, SPIRIT_SMALL } from '../utils/ascii-art';

export class SpectralLogger {
  private verbosity: LogLevel;
  private ghostMode: boolean;
  private theme: ThemeConfig;

  constructor(verbosity: LogLevel = LogLevel.INFO, ghostMode: boolean = false) {
    this.verbosity = verbosity;
    this.ghostMode = ghostMode;
    this.theme = this.getDefaultTheme();
  }

  private getDefaultTheme(): ThemeConfig {
    return {
      colors: {
        info: 'cyan',
        warn: 'yellow',
        error: 'red',
        success: 'green'
      },
      symbols: {
        ghost: GHOST_SMALL,
        skull: SKULL_SMALL,
        spirit: SPIRIT_SMALL
      }
    };
  }

  setGhostMode(enabled: boolean): void {
    this.ghostMode = enabled;
  }

  setVerbosity(level: LogLevel): void {
    this.verbosity = level;
  }

  info(message: string): void {
    if (this.ghostMode || this.verbosity < LogLevel.INFO) return;
    console.log(chalk.cyan(`${this.theme.symbols.spirit} ${message}`));
  }

  warn(message: string): void {
    if (this.ghostMode || this.verbosity < LogLevel.WARN) return;
    console.warn(chalk.yellow(`${this.theme.symbols.ghost} ${message}`));
  }

  error(message: string): void {
    if (this.verbosity < LogLevel.ERROR) return;
    console.error(chalk.red(`${this.theme.symbols.skull} ${message}`));
  }

  success(message: string): void {
    if (this.ghostMode || this.verbosity < LogLevel.INFO) return;
    console.log(chalk.green(`✓ ${message}`));
  }

  debug(message: string): void {
    if (this.ghostMode || this.verbosity < LogLevel.DEBUG) return;
    console.log(chalk.gray(`[DEBUG] ${message}`));
  }

  spinner(message: string): Ora {
    if (this.ghostMode) {
      return ora({ text: message, isSilent: true });
    }
    return ora(message).start();
  }

  banner(text: string): void {
    if (this.ghostMode) return;
    console.log(chalk.magenta(text));
  }
}
