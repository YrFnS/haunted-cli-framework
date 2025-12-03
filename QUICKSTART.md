# 🚀 Quick Start Guide

## Setup (5 minutes)

### 1. Install Dependencies
```bash
npm install
```

### 2. Build the Framework
```bash
npm run build
```

### 3. Test the CLI
```bash
node dist/cli.js --help
```

You should see the haunted banner and available commands!

## Next Steps

### Build Demo Application 1: Graveyard Manager
```bash
cd examples/graveyard-manager
npm install
npm run build
node dist/cli.js --help
```

### Build Demo Application 2: Spirit Writer
```bash
cd examples/spirit-writer
npm install
npm run build
node dist/cli.js --help
```

## Development Workflow

### With Kiro Agent Hooks
The project has hooks configured to:
- Auto-build on TypeScript file save
- Auto-test on file save

Just save your files and watch the magic happen!

### Manual Commands
```bash
# Build
npm run build

# Test
npm test

# Lint
npm run lint

# Watch mode
npm run dev
```

## Creating Your First Plugin

1. Create a new file in `src/plugins/`
2. Extend `BasePlugin`
3. Implement `execute()` method
4. Export your plugin

Example:
```typescript
import { BasePlugin } from './Plugin.interface';

export class HelloPlugin extends BasePlugin {
  name = 'hello';
  version = '1.0.0';
  description = 'Says hello in a spooky way';

  async execute(args: any): Promise<any> {
    return '👻 Boo! Hello from the spirit realm!';
  }
}
```

## Troubleshooting

### Build Errors
```bash
# Clean and rebuild
rm -rf dist node_modules
npm install
npm run build
```

### TypeScript Errors
Check `tsconfig.json` and ensure all paths are correct.

### Plugin Not Found
Ensure plugin paths are configured in your config file or use default paths.

## What's Next?

1. ✅ Core framework is built
2. 🔨 Implement Graveyard Manager features
3. 🔨 Implement Spirit Writer features
4. 📝 Write tests
5. 🎥 Create demo video
6. 📤 Submit to Devpost

See [tasks.md](.kiro/specs/haunted-cli-framework/tasks.md) for the full roadmap!
