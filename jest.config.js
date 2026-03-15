module.exports = {
  projects: [
    {
      displayName: 'unit',
      testMatch: [
        '<rootDir>/src/utils/__tests__/**/*.test.ts',
        '<rootDir>/src/features/**/__tests__/**/*.test.ts',
        '<rootDir>/src/services/**/__tests__/**/*.test.ts',
        '<rootDir>/src/services/**/*.test.ts',
        '<rootDir>/src/store/__tests__/**/*.test.ts',
        '<rootDir>/src/lib/**/__tests__/**/*.test.ts',
        '<rootDir>/src/lib/**/*.test.ts',
      ],
      testEnvironment: 'node',
      transform: {
        '^.+\\.(js|jsx|ts|tsx)$': 'babel-jest',
      },
      moduleNameMapper: {
        '^@/(.*)$': '<rootDir>/src/$1',
        '^@sentry/react-native$': '<rootDir>/src/__mocks__/@sentry/react-native.ts',
        '^expo-constants$': '<rootDir>/src/__mocks__/expo-constants.ts',
        '^expo-crypto$': '<rootDir>/src/__mocks__/expo-crypto.ts',
      },
    },
    {
      displayName: 'components',
      preset: 'jest-expo',
      testMatch: ['<rootDir>/src/components/__tests__/**/*.test.tsx'],
      transformIgnorePatterns: [
        'node_modules/(?!((jest-)?react-native|@react-native(-community)?)|expo(nent)?|@expo(nent)?/.*|@expo-google-fonts/.*|react-navigation|@react-navigation/.*|@unimodules/.*|unimodules|sentry-expo|native-base|react-native-svg|victory-native|@reduxjs/toolkit|react-redux)',
      ],
      setupFilesAfterEnv: ['<rootDir>/jest.setup.js'],
      moduleNameMapper: {
        '^@/(.*)$': '<rootDir>/src/$1',
      },
    },
  ],
  testPathIgnorePatterns: ['/node_modules/', '/android/', '/ios/'],
  collectCoverageFrom: [
    'src/**/*.{ts,tsx}',
    '!src/**/*.d.ts',
    '!src/**/index.ts',
    '!src/types/**',
  ],
}
