/** @type {import('jest').Config} */
module.exports = {
  roots: ['<rootDir>/src'],
  displayName: 'web',
  testEnvironment: 'jsdom',
  setupFilesAfterEnv: ['<rootDir>/jest.setup.ts'],
  moduleFileExtensions: ['ts', 'tsx', 'js', 'jsx', 'json'],
  testMatch: ['**/*.test.ts', '**/*.test.tsx'],
  moduleNameMapper: {
    '^react-native$': 'react-native-web',


    '^react-native-svg$': '<rootDir>/src/__testing__/reactNativeSvgMock.js',
  },
  transform: {
    '^.+\.(ts|tsx)$': ['ts-jest', { tsconfig: 'tsconfig.test.json' }],
  },
  collectCoverageFrom: ['src/**/*.ts', 'src/**/*.tsx', '!src/**/*.d.ts', '!src/**/index.ts'],
  coverageReporters: ['text', 'lcov', 'html'],
};
