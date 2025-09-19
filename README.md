# MSW GraphQL Demo - Proof of Concept

This project demonstrates how Mock Service Worker (MSW) can replace conditional mocking logic in your React/Next.js applications, specifically focusing on GraphQL API mocking.

## 🎯 Problem Statement

Currently, our team workflow involves:
- Using Postman to hit lower environment endpoints
- Copying response data manually
- Pasting responses into local mock files
- Adding conditional logic in components to serve mocked data in local environments

This leads to:
- ❌ Scattered conditional logic throughout components
- ❌ Mock data that gets out of sync with real APIs
- ❌ Difficult testing scenarios
- ❌ Environment-specific code in business logic
- ❌ Hard to share mocks between team members

## ✅ MSW Solution

MSW intercepts network requests at the browser level and provides:
- ✅ No conditional logic in components
- ✅ Same code works in all environments
- ✅ Easy to test different scenarios
- ✅ Centralized mock management
- ✅ Network-level mocking (works with any HTTP client)
- ✅ Easy to share and version control mocks

## 🚀 Quick Start

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Run the development server:**
   ```bash
   npm run dev
   ```

3. **Open your browser:**
   Navigate to [http://localhost:3000](http://localhost:3000)

## 📦 Repository Setup

This repository is ready to push to GitHub:

1. **Create repository on GitHub:**
   - Go to GitHub and create a new repository named `msw-poc`
   - Don't initialize with README (we already have one)

2. **Push to GitHub:**
   ```bash
   git push -u origin main
   ```

3. **Clone for team members:**
   ```bash
   git clone https://github.com/softwaresean/msw-poc.git
   cd msw-poc
   npm install
   npm run dev
   ```

## 📁 Project Structure

```
src/
├── mocks/
│   ├── handlers.ts      # MSW request handlers (GraphQL mocks)
│   ├── browser.ts       # Browser worker setup
│   └── server.ts        # Node.js server setup (for testing)
├── lib/
│   ├── apollo-client.ts # Apollo GraphQL client
│   └── graphql/
│       └── queries.ts   # GraphQL queries and mutations
├── components/
│   ├── MSWProvider.tsx  # MSW initialization component
│   ├── ApolloProvider.tsx
│   ├── OldWayExample.tsx    # Shows the old conditional approach
│   ├── MSWExample.tsx       # Shows the MSW approach
│   ├── ProjectsExample.tsx  # Additional GraphQL example
│   └── AEMContentExample.tsx # AEM content fragment simulation
└── app/
    ├── layout.tsx       # Root layout with providers
    └── page.tsx         # Main demo page
```

## 🔧 Key Features Demonstrated

### 1. GraphQL Mocking
- User management (queries and mutations)
- Project data fetching
- Error handling scenarios

### 2. AEM Content Simulation
- Content fragment mocking
- Dynamic content structure
- Simulates your `model.json` workflow

### 3. Side-by-Side Comparison
- Old way: Conditional logic scattered in components
- MSW way: Clean components with centralized mocking

## 🧪 Testing Integration

MSW works seamlessly with your existing testing setup:

```javascript
// jest.setup.js
import { server } from './src/mocks/server'

beforeAll(() => server.listen())
afterEach(() => server.resetHandlers())
afterAll(() => server.close())
```

## 🔄 Different Scenarios

You can easily test different scenarios by modifying handlers:

```typescript
// Test error scenarios
graphql.query('GetUsers', () => {
  return HttpResponse.json({
    errors: [{ message: 'Users service unavailable' }]
  })
})

// Test loading states
graphql.query('GetUsers', () => {
  return new Promise(resolve => {
    setTimeout(() => {
      resolve(HttpResponse.json({ data: { users: [] } }))
    }, 3000)
  })
})
```

## 📈 Benefits for Your Team

1. **Faster Development**: No more Postman → copy → paste workflow
2. **Better Testing**: Consistent mocks across all environments
3. **Easy Maintenance**: Update mocks in one place
4. **Realistic Testing**: Network-level mocking behaves like production
5. **Team Collaboration**: Share mocks via version control
6. **Works Everywhere**: Browser, Node.js, React Native, Storybook

## 🎨 AEM Integration

The demo shows how MSW can replace your `model.json` workflow:
- Mock AEM content fragments
- Test different content scenarios
- No need to copy/paste from AEM environments

## 🚀 Next Steps

1. **Gradual Migration**: Start with one component/API
2. **Team Training**: Share this demo with your engineers
3. **Mock Library**: Build a shared library of common mocks
4. **CI/CD Integration**: Use MSW in your testing pipeline
5. **Storybook Integration**: Use same mocks in component stories

## 📚 Resources

- [MSW Documentation](https://mswjs.io/)
- [GraphQL Mocking Guide](https://mswjs.io/docs/network-behavior/graphql)
- [Testing with MSW](https://mswjs.io/docs/integrations/jest)

## 🤝 Team Adoption

This POC demonstrates that MSW can:
- Eliminate conditional mocking logic
- Improve developer experience
- Reduce time spent on manual mock management
- Provide consistent testing environments
- Scale with your team's needs

Ready to modernize your mocking strategy? Let's discuss implementation! 🚀