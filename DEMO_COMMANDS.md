# 🎬 Demo Commands - Copy & Paste Ready

## Quick Demo Sequence (For Video)

### 1. Framework Introduction (30 seconds)
```bash
# Show the spooky banner and help
node dist/cli.js --help

# Show available plugins
node dist/cli.js list-plugins

# Show history (empty at first)
node dist/cli.js history
```

### 2. Graveyard Manager Demo (60 seconds)
```bash
cd examples/graveyard-manager

# Show what it can do
node dist/cli.js --help

# Check service health
node dist/cli.js health-check

# Scan for dead code
node dist/cli.js scan ./src --patterns "@deprecated,TODO"

# Generate a report
node dist/cli.js report
```

### 3. Spirit Writer Demo (60 seconds)
```bash
cd ../spirit-writer

# Show available templates
node dist/cli.js list-templates

# Generate a spooky story
node dist/cli.js summon story --topic "Haunted Mansion"

# Generate a poem
node dist/cli.js summon poem

# Batch generate multiple pieces
node dist/cli.js ritual --count 3 --template story
```

### 4. Show Kiro Integration (20 seconds)
```bash
cd ../..

# Show the .kiro directory structure
ls -R .kiro  # Mac/Linux
dir /s .kiro  # Windows

# Or just show it in file explorer
```

---

## Impressive Commands for Screenshots

### Best Visual Outputs

**Health Check Table**:
```bash
cd examples/graveyard-manager
node dist/cli.js health-check
```

**Dead Code Scan**:
```bash
node dist/cli.js scan ./src --patterns "TODO,FIXME,@deprecated"
```

**Story Generation**:
```bash
cd ../spirit-writer
node dist/cli.js summon story --topic "Dark Forest at Midnight"
```

**Batch Poem Generation**:
```bash
node dist/cli.js ritual --count 5 --template poem
```

**Ghost Mode Comparison**:
```bash
# Normal mode
node dist/cli.js summon story

# Ghost mode (silent)
node dist/cli.js --ghost-mode summon story
```

---

## Test All Features (Complete Walkthrough)

### Framework Core
```bash
# From root directory
node dist/cli.js --help
node dist/cli.js --version
node dist/cli.js list-plugins
node dist/cli.js history
node dist/cli.js --ghost-mode history
node dist/cli.js --verbose history
```

### Graveyard Manager - All Commands
```bash
cd examples/graveyard-manager

# Help
node dist/cli.js --help

# Health check
node dist/cli.js health-check

# Scan with default patterns
node dist/cli.js scan ./src

# Scan with custom patterns
node dist/cli.js scan ./src --patterns "console.log,debugger"

# Cleanup (dry run - safe)
node dist/cli.js cleanup ./src --dry-run --patterns "TODO"

# Report in different formats
node dist/cli.js report
node dist/cli.js report --format json
node dist/cli.js report --format markdown

# Resurrect (undo)
node dist/cli.js resurrect

# Ghost mode
node dist/cli.js --ghost-mode health-check
```

### Spirit Writer - All Commands
```bash
cd ../spirit-writer

# Help
node dist/cli.js --help

# List templates
node dist/cli.js list-templates

# Generate from each template
node dist/cli.js summon blog-post --topic "Spooky Development"
node dist/cli.js summon story --topic "Cursed Code"
node dist/cli.js summon poem

# With options
node dist/cli.js summon story --topic "Graveyard" --tone "mysterious" --length "long"

# Interactive mode
node dist/cli.js conjure

# Batch generation
node dist/cli.js ritual --count 3 --template story
node dist/cli.js ritual --count 5 --template poem

# Export (create test file first)
echo "# Test Content" > test.md
node dist/cli.js export test.md --format html
node dist/cli.js export test.md --format txt

# Ghost mode
node dist/cli.js --ghost-mode summon story
```

---

## One-Liner Smoke Test

```bash
npm test && node dist/cli.js --help && cd examples/graveyard-manager && node dist/cli.js health-check && cd ../spirit-writer && node dist/cli.js summon story && echo "✅ All tests passed!"
```

---

## For Demo Video Recording

### Scene 1: Introduction
```bash
# Show README in editor
# Then terminal:
node dist/cli.js --help
```

### Scene 2: Framework Features
```bash
node dist/cli.js list-plugins
node dist/cli.js history
```

### Scene 3: Graveyard Manager
```bash
cd examples/graveyard-manager
node dist/cli.js health-check
node dist/cli.js scan ./src
```

### Scene 4: Spirit Writer
```bash
cd ../spirit-writer
node dist/cli.js list-templates
node dist/cli.js summon story --topic "Haunted Development"
node dist/cli.js ritual --count 2
```

### Scene 5: Kiro Integration
```bash
# Show .kiro directory in file explorer
# Show specs, hooks, steering files
```

---

## Troubleshooting Commands

### If something doesn't work:
```bash
# Rebuild everything
npm run build
cd examples/graveyard-manager && npm run build
cd ../spirit-writer && npm run build
cd ../..

# Run tests
npm test

# Check if files exist
ls dist/cli.js
ls examples/graveyard-manager/dist/cli.js
ls examples/spirit-writer/dist/cli.js
```

---

## Performance Test

```bash
# Test startup time (should be fast)
time node dist/cli.js --help

# Test large scan
cd examples/graveyard-manager
time node dist/cli.js scan ../../node_modules --patterns "TODO"
```

---

## Copy-Paste Test Script

Save this as `quick-test.sh` (Mac/Linux) or `quick-test.bat` (Windows):

```bash
#!/bin/bash
echo "🧪 Quick Test Script"
echo ""

echo "✅ Testing framework..."
node dist/cli.js --help

echo ""
echo "✅ Testing Graveyard Manager..."
cd examples/graveyard-manager
node dist/cli.js health-check

echo ""
echo "✅ Testing Spirit Writer..."
cd ../spirit-writer
node dist/cli.js summon story --topic "Test"

echo ""
echo "🎉 All demos working!"
```

Then run:
```bash
chmod +x quick-test.sh
./quick-test.sh
```

---

## Best Commands for Screenshots

1. **Framework Banner**: `node dist/cli.js history`
2. **Health Check Table**: `cd examples/graveyard-manager && node dist/cli.js health-check`
3. **Dead Code Scan**: `node dist/cli.js scan ./src`
4. **Story Generation**: `cd ../spirit-writer && node dist/cli.js summon story --topic "Haunted Castle"`
5. **Batch Generation**: `node dist/cli.js ritual --count 3 --template poem`
6. **Test Results**: `npm test`

---

Ready to record your demo! 🎬
