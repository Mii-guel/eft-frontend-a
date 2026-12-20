module.exports = {
  testEnvironment: 'jsdom',
  setupFilesAfterEnv: ['<rootDir>/jest.setup.js'],
  moduleNameMapper: { '\\.(css|svg|png)$': 'identity-obj-proxy' },
  testMatch: ['<rootDir>/src/__tests__/**/*.test.{js,jsx}'],
  collectCoverageFrom: ['src/**/*.{js,jsx}', '!src/main.jsx', '!src/__tests__/**'],
  coverageDirectory: 'coverage/unit',
  coverageReporters: ['text', 'text-summary', 'lcov'],
  // Exigencia de la evaluación: cobertura general de pruebas unitarias superior al 70%.
  coverageThreshold: { global: { statements: 70, branches: 70, functions: 70, lines: 70 } }
};
