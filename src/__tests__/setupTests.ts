// Setup file for Jest
import '@testing-library/jest-dom';

// Suppress act() warnings for async state updates that are expected in animations
const originalError = console.error;
console.error = (...args: any[]) => {
  if (args[0]?.includes?.('An update to') && args[0]?.includes?.('was not wrapped in act')) {
    return;
  }
  originalError(...args);
};
