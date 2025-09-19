// Optional: configure or set up a testing framework before each test.
// If you delete this file, remove `setupFilesAfterEnv` from `jest.config.js`

// Learn more: https://jestjs.io/docs/configuration#setupfilesafterenv-array
import '@testing-library/jest-dom'

// MSW server setup is disabled for this demo due to dependency issues
// In a real project, you would set up MSW server here for testing
// See: https://mswjs.io/docs/integrations/jest