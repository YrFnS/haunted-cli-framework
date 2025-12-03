# Haunted CLI Framework - Design

## Architecture Overview

```
┌─────────────────────────────────────┐
│         CLI Entry Point             │
│         (cli.ts)                    │
└──────────────┬──────────────────────┘
               │
┌──────────────▼──────────────────────┐
│      Command Parser                 │
│      (uses commander.js)            │
└──────────────┬──────────────────────┘
               │
┌──────────────▼──────────────────────┐
│      Haunted Framework Core         │
│  ┌────────────────────────────┐    │
│  │  Ghost Mode Manager        │    │
│  │  Resurrection Engine       │    │
│  │  Plugin Summoner           │    │
│  │  Spectral Logger           │    │
│  │  Config Keeper             │    │
│  └────────────────────────────┘    │
└──────────────┬──────────────────────┘
               │
┌──────────────▼──────────────────────┐
│         Plugin System               │
│  (Dynamically loaded modules)       │
└─────────────────────────────────────┘
```

## Core Components

### 1. HauntedFramework (Main Class)
**Responsibility**: Orchestrate all framework features
**Properties**:
- `config: ConfigKeeper`
- `logger: SpectralLogger`
- `resurrector: ResurrectionEngine`
- `summoner: PluginSummoner`
- `ghostMode: boolean`

**Methods**:
- `initialize(config?: Config): Promise<void>`
- `execute(command: string, args: any): Promise<void>`
- `enableGhostMode(): void`
- `disableGhostMode(): void`

### 2. SpectralLogger
**Responsibility**: Themed console output
**Properties**:
- `verbosity: LogLevel`
- `ghostMode: boolean`
- `theme: ThemeConfig`

**Methods**:
- `info(message: string): void`
- `warn(message: string): void`
- `error(message: string): void`
- `success(message: string): void`
- `spinner(message: string): Spinner`
- `progress(total: number): ProgressBar`

**Correctness Properties**:
- P2.1: In ghost mode, only errors are output (maps to AC2.1, AC2.3)
- P2.2: All log methods respect verbosity settings (maps to AC5.5)
- P2.3: Color codes are applied correctly per log level (maps to AC5.1)

### 3. ResurrectionEngine
**Responsibility**: State management and undo functionality
**Properties**:
- `stateHistory: StateSnapshot[]`
- `maxHistorySize: number`
- `persistPath: string`

**Methods**:
- `captureState(label: string, data: any): void`
- `resurrect(steps?: number): Promise<void>`
- `listSnapshots(): StateSnapshot[]`
- `clearHistory(): void`
- `persist(): Promise<void>`
- `restore(): Promise<void>`

**Correctness Properties**:
- P3.1: State snapshots are immutable once captured (maps to AC3.1)
- P3.2: Resurrect restores exact previous state (maps to AC3.2)
- P3.3: History maintains LIFO order (maps to AC3.3)
- P3.4: Persisted state survives process restart (maps to AC3.4)

### 4. PluginSummoner
**Responsibility**: Plugin discovery, loading, and lifecycle
**Properties**:
- `plugins: Map<string, Plugin>`
- `pluginPaths: string[]`

**Methods**:
- `summon(pluginName: string): Promise<Plugin>`
- `banish(pluginName: string): void`
- `listSummoned(): Plugin[]`
- `executePlugin(name: string, args: any): Promise<any>`

**Correctness Properties**:
- P4.1: Plugins are loaded only once (maps to AC4.1, AC4.2)
- P4.2: Plugin lifecycle hooks execute in order: init → execute → cleanup (maps to AC4.3)
- P4.3: Plugin dependencies are resolved before execution (maps to AC4.4)

### 5. ConfigKeeper
**Responsibility**: Configuration management with precedence
**Properties**:
- `config: Config`
- `sources: ConfigSource[]`

**Methods**:
- `load(path?: string): Promise<void>`
- `get(key: string): any`
- `set(key: string, value: any): void`
- `validate(): boolean`
- `generateDefault(): Config`

**Correctness Properties**:
- P6.1: CLI flags override env vars override config file (maps to AC6.2, AC6.3)
- P6.2: Invalid config throws validation error (maps to AC6.4)
- P6.3: Missing config generates valid defaults (maps to AC6.5)

## Plugin Interface

```typescript
interface Plugin {
  name: string;
  version: string;
  description: string;
  
  init?(framework: HauntedFramework): Promise<void>;
  execute(args: any): Promise<any>;
  cleanup?(): Promise<void>;
  
  dependencies?: string[];
  commands?: CommandDefinition[];
}
```

## Data Models

### StateSnapshot
```typescript
interface StateSnapshot {
  id: string;
  timestamp: number;
  label: string;
  data: any;
  checksum: string;
}
```

### Config
```typescript
interface Config {
  ghostMode: boolean;
  verbosity: LogLevel;
  pluginPaths: string[];
  resurrectionHistorySize: number;
  theme: ThemeConfig;
  [key: string]: any;
}
```

## File Structure

```
src/
├── index.ts                 # Main export
├── cli.ts                   # CLI entry point
├── core/
│   ├── HauntedFramework.ts
│   ├── SpectralLogger.ts
│   ├── ResurrectionEngine.ts
│   ├── PluginSummoner.ts
│   └── ConfigKeeper.ts
├── plugins/
│   ├── Plugin.interface.ts
│   └── PluginLoader.ts
├── utils/
│   ├── ascii-art.ts
│   ├── colors.ts
│   └── validators.ts
└── types/
    └── index.ts
```

## Technology Stack
- **Language**: TypeScript
- **CLI Parsing**: Commander.js
- **Styling**: Chalk
- **Spinners**: Ora
- **Prompts**: Inquirer
- **Testing**: Jest
