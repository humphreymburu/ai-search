import nextJest from 'next/jest.js'

const createJestConfig = nextJest({
    dir: './',
})

/** @type {import('jest').Config} */
const customJestConfig = {
    moduleDirectories: ['node_modules', '<rootDir>/'],
    testEnvironment: 'jest-environment-jsdom',
    collectCoverageFrom: ["src/**/*.tsx", "src/**/*.ts", "!**/node_modules/**"],
    coverageReporters: ["html", "text", "text-summary", "cobertura"],
}

export default createJestConfig(customJestConfig)
