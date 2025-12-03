# 👻 Haunted CLI Framework

A spooky, feature-rich skeleton for building command-line applications with supernatural powers.

Built for **Kiroween Hackathon 2025** - Category: **Skeleton Crew**

## 🎃 Features

- **Ghost Mode**: Silent execution for stealthy operations
- **Resurrection**: Built-in undo/rollback system for safe operations
- **Summoning System**: Powerful plugin architecture for extensibility
- **Spectral Logging**: Themed, beautiful console output
- **Cursed Config**: Flexible configuration with precedence (CLI > ENV > File)
- **Spooky Theme**: Supernatural terminology and ASCII art throughout

## 📦 Project Structure

```
haunted-cli-framework/          # Core skeleton framework
├── src/
│   ├── core/                   # Framework core components
│   │   ├── HauntedFramework.ts # Main orchestrator
│   │   ├── SpectralLogger.ts   # Themed logging
│   │   ├── ResurrectionEngine.ts # State management
│   │   ├── PluginSummoner.ts   # Plugin system
│   │   └── ConfigKeeper.ts     # Configuration
│   ├── plugins/                # Plugin interfaces
│   ├── utils/                  # Utilities & ASCII art
│   └── types/                  # TypeScript definitions
├── examples/
│   ├── graveyard-manager/      # Demo 1: DevOps tool
│   └── spirit-writer/          # Demo 2: Content generator
└── .kiro/                      # Kiro development artifacts
    ├── specs/                  # Spec-driven development
    ├── steering/               # Coding standards
    └── hooks/                  # Automated workflows
```

## 🚀 Quick Start

### Install Dependencies
```bash
npm install
npm run build
```

### Try the CLI
```bash
# Show help
node dist/cli.js --help

# List available plugins
node dist/cli.js list-plugins

# View resurrection history
node dist/cli.js history

# Enable ghost mode
node dist/cli.js --ghost-mode summon example-plugin
```

### Use as a Library
```typescript
import { HauntedFramework } from 'haunted-cli-framework';

const framework = new HauntedFramework();
await framework.initialize();

// Enable ghost mode
framework.enableGhostMode();

// Execute a plugin
await framework.execute('my-plugin', { args: 'here' });

// Resurrect previous state
await framework.resurrector.resurrect(1);
```

## 🎯 Demo Applications

### 1. Graveyard Manager (DevOps Tool)
Manage deprecated code and dead services with supernatural efficiency.

```bash
cd examples/graveyard-manager
npm install && npm run build
```

### 2. Spirit Writer (Content Generator)
AI-powered content generation with a haunting twist.

```bash
cd examples/spirit-writer
npm install && npm run build
```

## 🔌 Creating Plugins

```typescript
import { BasePlugin } from 'haunted-cli-framework';

export class MyPlugin extends BasePlugin {
  name = 'my-plugin';
  version = '1.0.0';
  description = 'Does something spooky';

  async execute(args: any): Promise<any> {
    // Your plugin logic here
    return { success: true };
  }
}
```

## 📖 Documentation

- [Requirements](/.kiro/specs/haunted-cli-framework/requirements.md)
- [Design](/.kiro/specs/haunted-cli-framework/design.md)
- [Tasks](/.kiro/specs/haunted-cli-framework/tasks.md)
- [Kiro Usage](KIRO_USAGE.md)

## 🏆 Kiroween Hackathon 2025

**Category**: Skeleton Crew

This framework demonstrates:
- ✅ Minimal yet powerful skeleton architecture
- ✅ Two distinct demo applications
- ✅ Extensive use of Kiro features (specs, hooks, steering, vibe coding)
- ✅ Spooky theme alignment with Kiroween
- ✅ Production-ready code quality

### How Kiro Was Used
See [KIRO_USAGE.md](KIRO_USAGE.md) for detailed documentation on how Kiro's features accelerated development.

## 🧪 Testing

```bash
npm test
npm run lint
```

## 📄 License

MIT License - See [LICENSE](LICENSE) for details
