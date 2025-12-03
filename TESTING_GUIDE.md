# 🧪 Testing Guide - Haunted CLI Framework

## Quick Test Commands

### Test Everything (Recommended First)
```bash
# From root directory
npm test
```

### Test Framework CLI
```bash
# Show help
node dist/cli.js --help

# List plugins
node dist/cli.js list-plugins

# View history
node dist/cli.js history
```

### Test Graveyard Manager
```bash
cd examples/graveyard-manager

# Show help
node dist/cli.js --help

# Health check
node dist/cli.js health-check

# Scan current directory
node dist/cli.js scan ./src

# Generate report
node dist/cli.js report
```

### Test Spirit Writer
```bash
cd examples/spirit-writer

# Show help
node dist/cli.js --help

# List templates
node dist/cli.js list-templates

# Generate story
node dist/cli.js summon story --topic "Dark Forest"

# Generate poem
node dist/cli.js summon poem

# Batch generation
node dist/cli.js ritual --count 3 --template story

# Interactive mode
node dist/cli.js conjure
```

---

## Detailed Testing Steps

### 1. Framework Core Tests

```bash
# Run all unit tests
npm test

# Run with coverage
npx jest --coverage

# Run specific test file
npx jest src/core/__tests__/ResurrectionEngine.test.ts

# Watch mode (auto-rerun on changes)
npm run dev
# In another terminal:
npx jest --watch
```

**Expected Output**:
```
Test Suites: 7 passed, 7 total
Tests:       89 passed, 89 total
Coverage:    83%
Time:        < 8 seconds
```

---

### 2. Framework CLI Tests

#### Test 1: Help Screen
```bash
node dist/cli.js --help
```

**Expected**: Shows commands (summon, resurrect, history, list-plugins)

#### Test 2: Ghost Mode
```bash
node dist/cli.js --ghost-mode history
```

**Expected**: Minimal output (only errors if any)

#### Test 3: Verbose Mode
```bash
node dist/cli.js --verbose history
```

**Expected**: Detailed debug output

#### Test 4: History (Empty)
```bash
node dist/cli.js history
```

**Expected**: "No history available" message

---

### 3. Graveyard Manager Tests

#### Setup
```bash
cd examples/graveyard-manager
npm install
npm run build
```

#### Test 1: Help Screen
```bash
node dist/cli.js --help
```

**Expected**: Shows 5 commands (scan, health-check, cleanup, report, resurrect)

#### Test 2: Health Check
```bash
node dist/cli.js health-check
```

**Expected**: 
- Table showing services
- Status (Alive/Dead)
- Response times
- 2 alive, 2 dead services

#### Test 3: Scan for Dead Code
```bash
# Scan the source directory
node dist/cli.js scan ./src --patterns "@deprecated,TODO,FIXME"
```

**Expected**:
- Spinner animation
- Count of dead code locations found
- Table with file, line, pattern, preview

#### Test 4: Scan with Custom Patterns
```bash
node dist/cli.js scan ./src --patterns "console.log"
```

**Expected**: Finds any console.log statements

#### Test 5: Generate Report
```bash
node dist/cli.js report
```

**Expected**: Shows graveyard history (may be empty initially)

#### Test 6: Report in JSON
```bash
node dist/cli.js report --format json
```

**Expected**: JSON formatted output

#### Test 7: Report in Markdown
```bash
node dist/cli.js report --format markdown
```

**Expected**: Markdown formatted output

#### Test 8: Cleanup (Dry Run)
```bash
node dist/cli.js cleanup ./src --dry-run --patterns "TODO"
```

**Expected**: 
- Shows what would be removed
- No actual changes made
- Message about dry run

#### Test 9: Ghost Mode
```bash
node dist/cli.js --ghost-mode health-check
```

**Expected**: Only table output, no decorative messages

---

### 4. Spirit Writer Tests

#### Setup
```bash
cd examples/spirit-writer
npm install
npm run build
```

#### Test 1: Help Screen
```bash
node dist/cli.js --help
```

**Expected**: Shows 5 commands (summon, conjure, ritual, export, list-templates)

#### Test 2: List Templates
```bash
node dist/cli.js list-templates
```

**Expected**: 
- blog-post
- story
- poem

#### Test 3: Generate Story
```bash
node dist/cli.js summon story --topic "Abandoned Castle"
```

**Expected**:
- Spinner animation
- Generated story with the topic
- Spooky content

#### Test 4: Generate Blog Post
```bash
node dist/cli.js summon blog-post --topic "Haunted Development"
```

**Expected**: Blog post format with title, author, content

#### Test 5: Generate Poem
```bash
node dist/cli.js summon poem
```

**Expected**: Short poem with spooky theme

#### Test 6: Custom Options
```bash
node dist/cli.js summon story --topic "Graveyard" --tone "mysterious" --length "long"
```

**Expected**: Longer story with mysterious tone

#### Test 7: Interactive Mode
```bash
node dist/cli.js conjure
```

**Expected**: Generates sample content interactively

#### Test 8: Batch Generation (Ritual)
```bash
node dist/cli.js ritual --count 3 --template story
```

**Expected**: 
- Generates 3 stories
- Shows each piece numbered
- Different content for each

#### Test 9: Export (Create Test File First)
```bash
# Create a test file
echo "# Test Content" > test-content.md
echo "This is a test." >> test-content.md

# Export to HTML
node dist/cli.js export test-content.md --format html

# Check output
type test-content.html  # Windows
# or
cat test-content.html   # Mac/Linux
```

**Expected**: HTML file created with proper formatting

#### Test 10: Ghost Mode
```bash
node dist/cli.js --ghost-mode summon story
```

**Expected**: Only the generated content, no decorative output

---

## Integration Tests

### Test 1: Resurrection Feature

```bash
cd examples/graveyard-manager

# Run health check (creates state)
node dist/cli.js health-check

# View history
node dist/cli.js report

# Run another command
node dist/cli.js scan ./src

# View updated history
node dist/cli.js report

# Resurrect previous state
node dist/cli.js resurrect
```

**Expected**: History shows operations, resurrect works

### Test 2: Ghost Mode Across Apps

```bash
# Framework
node dist/cli.js --ghost-mode history

# Graveyard Manager
cd examples/graveyard-manager
node dist/cli.js --ghost-mode health-check

# Spirit Writer
cd ../spirit-writer
node dist/cli.js --ghost-mode list-templates
```

**Expected**: All show minimal output

---

## Visual Testing Checklist

### Framework CLI
- [ ] Help screen displays correctly
- [ ] Banner shows (when not in ghost mode)
- [ ] Symbols display (👻, 💀, ✨)
- [ ] Colors work (cyan, yellow, red, green)
- [ ] Spinner animates
- [ ] Tables format correctly

### Graveyard Manager
- [ ] Health check table is readable
- [ ] Status symbols show (✅, 💀)
- [ ] Scan results table formats well
- [ ] Report output is clear
- [ ] Spinners work during operations

### Spirit Writer
- [ ] Template list is formatted
- [ ] Generated content is readable
- [ ] Batch output is organized
- [ ] Export creates valid files
- [ ] Symbols display (✨, 👻)

---

## Error Testing

### Test Invalid Commands
```bash
# Framework
node dist/cli.js invalid-command

# Graveyard Manager
cd examples/graveyard-manager
node dist/cli.js scan /nonexistent/path

# Spirit Writer
cd examples/spirit-writer
node dist/cli.js summon invalid-template
```

**Expected**: Helpful error messages, not crashes

### Test Missing Arguments
```bash
# Framework
node dist/cli.js summon

# Graveyard Manager
node dist/cli.js scan

# Spirit Writer
node dist/cli.js export
```

**Expected**: Error about missing required arguments

---

## Performance Testing

### Test Startup Time
```bash
# Should be fast (< 100ms)
time node dist/cli.js --help
```

### Test Large Scans
```bash
cd examples/graveyard-manager

# Scan large directory
node dist/cli.js scan ../../node_modules --patterns "TODO"
```

**Expected**: Handles large directories without crashing

---

## Cross-Platform Testing

### Windows
```cmd
node dist\cli.js --help
cd examples\graveyard-manager
node dist\cli.js health-check
```

### Mac/Linux
```bash
node dist/cli.js --help
cd examples/graveyard-manager
node dist/cli.js health-check
```

**Expected**: Works identically on all platforms

---

## Automated Test Script

Create `test-all.sh` (Mac/Linux) or `test-all.bat` (Windows):

```bash
#!/bin/bash
echo "🧪 Testing Haunted CLI Framework"
echo ""

echo "1️⃣ Running unit tests..."
npm test
if [ $? -ne 0 ]; then
    echo "❌ Unit tests failed"
    exit 1
fi

echo ""
echo "2️⃣ Testing framework CLI..."
node dist/cli.js --help > /dev/null
if [ $? -ne 0 ]; then
    echo "❌ Framework CLI failed"
    exit 1
fi

echo ""
echo "3️⃣ Testing Graveyard Manager..."
cd examples/graveyard-manager
node dist/cli.js health-check > /dev/null
if [ $? -ne 0 ]; then
    echo "❌ Graveyard Manager failed"
    exit 1
fi

echo ""
echo "4️⃣ Testing Spirit Writer..."
cd ../spirit-writer
node dist/cli.js list-templates > /dev/null
if [ $? -ne 0 ]; then
    echo "❌ Spirit Writer failed"
    exit 1
fi

echo ""
echo "✅ All tests passed!"
```

---

## Demo Video Testing

Before recording, test this sequence:

```bash
# 1. Framework
node dist/cli.js --help
node dist/cli.js list-plugins

# 2. Graveyard Manager
cd examples/graveyard-manager
node dist/cli.js health-check
node dist/cli.js scan ./src
node dist/cli.js report

# 3. Spirit Writer
cd ../spirit-writer
node dist/cli.js list-templates
node dist/cli.js summon story --topic "Haunted Mansion"
node dist/cli.js ritual --count 2 --template poem
```

**Make sure**: All commands work smoothly without errors

---

## Troubleshooting

### "Cannot find module"
```bash
# Rebuild everything
npm run build
cd examples/graveyard-manager && npm run build
cd ../spirit-writer && npm run build
```

### "Command not found"
```bash
# Make sure you're in the right directory
pwd  # Check current directory
ls dist/cli.js  # Verify file exists
```

### Tests failing
```bash
# Clean and reinstall
rm -rf node_modules dist
npm install
npm run build
npm test
```

### Symbols not displaying
- Update terminal font to one with emoji support
- Use Windows Terminal instead of CMD
- Check terminal encoding (UTF-8)

---

## Quick Smoke Test (2 minutes)

Run this to verify everything works:

```bash
# From root
npm test && \
node dist/cli.js --help && \
cd examples/graveyard-manager && \
node dist/cli.js health-check && \
cd ../spirit-writer && \
node dist/cli.js summon story && \
echo "✅ All smoke tests passed!"
```

If this completes without errors, you're good to go! 🎉
