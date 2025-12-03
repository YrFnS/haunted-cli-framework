# 💀 Graveyard Manager

A DevOps tool built on the Haunted CLI Framework for managing deprecated code and dead services.

## Features

- **Scan for Dead Code**: Find deprecated functions, unused imports, and zombie code
- **Service Health Check**: Monitor which services are alive or dead
- **Cleanup Commands**: Safely remove deprecated code with resurrection backup
- **Graveyard Reports**: Generate spooky reports of what's been laid to rest

## Installation

```bash
npm install
npm run build
```

## Usage

```bash
# Scan for dead code
graveyard scan ./src

# Check service health
graveyard health-check

# Clean up deprecated code
graveyard cleanup --dry-run

# View the graveyard
graveyard report
```

## Built With Haunted CLI Framework

This application demonstrates:
- Plugin system for extensible scanning
- Resurrection feature for safe cleanup
- Ghost mode for CI/CD integration
- Spectral logging for beautiful output
