/**
 * ResurrectionEngine - State management and undo functionality
 */

import { promises as fs } from 'fs';
import { StateSnapshot } from '../types';
import { generateChecksum } from '../utils/validators';

export class ResurrectionEngine {
  private stateHistory: StateSnapshot[];
  private maxHistorySize: number;
  private persistPath: string;

  constructor(maxHistorySize: number = 10, persistPath: string = '.haunted-state.json') {
    this.stateHistory = [];
    this.maxHistorySize = maxHistorySize;
    this.persistPath = persistPath;
  }

  captureState(label: string, data: any): void {
    const snapshot: StateSnapshot = {
      id: `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
      timestamp: Date.now(),
      label,
      data: JSON.parse(JSON.stringify(data)),
      checksum: generateChecksum(data)
    };

    this.stateHistory.push(snapshot);

    if (this.stateHistory.length > this.maxHistorySize) {
      this.stateHistory.shift();
    }
  }

  async resurrect(steps: number = 1): Promise<StateSnapshot | null> {
    if (this.stateHistory.length === 0) {
      throw new Error('No state to resurrect - the graveyard is empty');
    }

    if (steps > this.stateHistory.length) {
      throw new Error(`Cannot go back ${steps} steps - only ${this.stateHistory.length} snapshots available`);
    }

    const targetIndex = this.stateHistory.length - steps;
    const snapshot = this.stateHistory[targetIndex];
    
    this.stateHistory = this.stateHistory.slice(0, targetIndex);
    
    return snapshot;
  }

  listSnapshots(): StateSnapshot[] {
    return this.stateHistory.map(s => ({
      ...s,
      data: undefined
    })) as StateSnapshot[];
  }

  clearHistory(): void {
    this.stateHistory = [];
  }

  async persist(): Promise<void> {
    try {
      const data = JSON.stringify(this.stateHistory, null, 2);
      await fs.writeFile(this.persistPath, data, 'utf-8');
    } catch (error) {
      throw new Error(`Failed to persist state: ${error}`);
    }
  }

  async restore(): Promise<void> {
    try {
      const content = await fs.readFile(this.persistPath, 'utf-8');
      this.stateHistory = JSON.parse(content);
    } catch (error) {
      // File doesn't exist or is invalid - start fresh
      this.stateHistory = [];
    }
  }

  getLatestSnapshot(): StateSnapshot | null {
    return this.stateHistory.length > 0 
      ? this.stateHistory[this.stateHistory.length - 1]
      : null;
  }
}
