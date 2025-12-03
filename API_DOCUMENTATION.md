# 👻 Haunted CLI Framework - API Documentation

## Core Classes

### HauntedFramework

Main orchestrator for the framework.

```typescript
import { HauntedFramework } from 'haunted-cli-framework';

const framework = new HauntedFramework();
await framework.initialize();
```

**Methods:**

- `initialize(configPath?: string): Promise<void>` - Initialize the framework with optional config
- `enableGhostMode(): void` - Enable silent execution mode
- `disableGhostMode(): void` - Disable ghost mode
- `isGhostMode(): boolean` - Check if ghost mode is active
- `execute(command: string, args?: any): Promise<any>` - Execute a plugin
- `shutdown(): Promise<void>` - Clean shutdown with state persistence

**Properties:**

- `config: ConfigKeeper` - Configuration manager
- `logger: SpectralLogger` - Themed logger
- `resurrector: ResurrectionEngine` - State management
- `summoner: PluginSummoner` - Plugin system

---

### SpectralLogger

Themed console output with ghost mode support.

```typescript
const logger = framework.logger;

logger.info('Information message');
logger.warn('Warning message');
logger.error('Error message');
logger.success('Success message');
```

**Methods:**

- `info(message: string): void` - Log info with spirit symbol
- `warn(message: string): void` - Log warning with ghost symbol
- `error(message: string): void` - Log error with skull symbol
- `success(message: string): void` - Log success message
- `debug(message: string): void` - Log debug message
- `spinner(message: string): Ora` - Create loading spinner
- `banner(text: string): void` - Display ASCII banner
- `setGhostMode(enabled: boolean): void` - Toggle ghost mode
- `setVerbosity(level: LogLevel): void` - Set log level

---

### ResurrectionEngine

State management and undo functionality.

```typescript
const resurrector = framework.resurrector;

// Capture state
resurrector.captureState('operation-name', { data: 'value' });

// Undo last operation
const snapshot = await resurrector.resurrect(1);

// View history
const history = resurrector.listSnapshots();
```

**Methods:**

- `captureState(label: string, data: any): void` - Save state snapshot
- `resurrect(steps?: number): Promise<StateSnapshot>` - Restore previous state
- `listSnapshots(): StateSnapshot[]` - Get history (without data)
- `getLatestSnapshot(): StateSnapshot | null` - Get most recent snapshot
- `clearHistory(): void` - Clear all snapshots
- `persist(): Promise<void>` - Save to disk
- `restore(): Promise<void>` - Load from disk

---

### PluginSummoner

Plugin discovery and lifecycle management.

```typescript
const summoner = framework.summoner;

// Load and execute plugin
const plugin = await summoner.summon('my-plugin');
const result = await plugin.execute({ args: 'here' });

// Or execute directly
const result = await summoner.executePlugin('my-plugin', { args: 'here' });

// Remove plugin
summoner.banish('my-plugin');
```

**Methods:**

- `summon(pluginName: string): Promise<Plugin>` - Load plugin
- `banish(pluginName: string): void` - Unload plugin
- `executePlugin(name: string, args: any): Promise<any>` - Load and execute
- `listSummoned(): Plugin[]` - Get loaded plugins
- `discoverPlugins(): Promise<string[]>` - Find available plugins

---

### ConfigKeeper

Configuration management with precedence.

```typescript
const config = framework.config;

// Get value
const ghostMode = config.get<boolean>('ghostMode');

// Set value
config.set('customKey', 'customValue');

// Get all config
const allConfig = config.getAll();
```

**Methods:**

- `load(path?: string): Promise<void>` - Load config from file
- `get<T>(key: string): T` - Get config value
- `set(key: string, value: any): void` - Set config value
- `getAll(): Config` - Get entire config
- `merge(partial: Partial<Config>, source: ConfigSource): void` - Merge config
- `validate(): boolean` - Validate config
- `generateDefault(): Config` - Get default config

**Precedence:** CLI > ENV > File > Default

---

## Plugin Development

### Creating a Plugin

```typescript
import { BasePlugin } from 'haunted-cli-framework';

export class MyPlugin extends BasePlugin {
  name = 'my-plugin';
  version = '1.0.0';
  description = 'Does something spooky';

  // Optional: Initialize with framework access
  async init(framework: HauntedFramework): Promise<void> {
    framework.logger.info('Plugin initialized');
  }

  // Required: Main execution logic
  async execute(args: any): Promise<any> {
    return { success: true, result: 'done' };
  }

  // Optional: Cleanup on unload
  async cleanup(): Promise<void> {
    // Clean up resources
  }
}
```

### Plugin Interface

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

---

## Types

### LogLevel

```typescript
enum LogLevel {
  SILENT = 0,
  ERROR = 1,
  WARN = 2,
  INFO = 3,
  DEBUG = 4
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

---

## CLI Usage

### Framework CLI

```bash
# Show help
haunted --help

# Enable ghost mode
haunted --ghost-mode summon plugin-name

# Verbose output
haunted --verbose summon plugin-name

# Custom config
haunted --config ./my-config.json summon plugin-name

# View history
haunted history

# Undo last operation
haunted resurrect

# List plugins
haunted list-plugins
```

### Environment Variables

```bash
# Enable ghost mode
export HAUNTED_GHOST_MODE=true

# Set verbosity
export HAUNTED_VERBOSITY=4  # DEBUG level
```

---

## Examples

### Basic Usage

```typescript
import { HauntedFramework } from 'haunted-cli-framework';

async function main() {
  const framework = new HauntedFramework();
  await framework.initialize();
  
  framework.logger.info('Starting application...');
  
  // Execute plugin
  const result = await framework.execute('my-plugin', {
    input: 'data'
  });
  
  framework.logger.success('Complete!');
  await framework.shutdown();
}
```

### With Resurrection

```typescript
// Capture state before risky operation
framework.resurrector.captureState('before-delete', {
  files: ['file1.txt', 'file2.txt']
});

try {
  // Risky operation
  await deleteFiles();
} catch (error) {
  // Restore if failed
  const snapshot = await framework.resurrector.resurrect(1);
  framework.logger.info('Restored previous state');
}
```

### Custom Configuration

```typescript
await framework.initialize('./my-config.json');

// Override specific values
framework.config.set('customOption', 'value');

// Enable ghost mode programmatically
framework.enableGhostMode();
```

---

## Best Practices

1. **Always capture state** before destructive operations
2. **Use ghost mode** in CI/CD pipelines
3. **Implement plugin cleanup** to prevent resource leaks
4. **Validate plugin args** in execute method
5. **Use appropriate log levels** for different messages
6. **Test plugins** independently before integration
7. **Document plugin dependencies** clearly
8. **Handle errors gracefully** in plugins
