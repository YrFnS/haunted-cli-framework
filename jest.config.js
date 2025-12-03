module.exports = {
  preset: 'ts-jest',
  testEnvironment: 'node',
  roots: ['<rootDir>/src'],
  testMatch: ['**/__tests__/**/*.ts', '**/?(*.)+(spec|test).ts'],
  collectCoverageFrom: [
    'src/**/*.ts',
    '!src/**/*.d.ts',
    '!src/**/*.test.ts',
    '!src/**/*.spec.ts'
  ],
  coverageThreshold: {
    global: {
      branches: 65,
      functions: 70,
      lines: 65,
      statements: 65
    }
  },
  coveragePathIgnorePatterns: [
    '/node_modules/',
    '/dist/',
    'cli.ts',
    'index.ts'
  ]
};
