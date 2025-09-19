import { OldWayExample } from '../components/OldWayExample'
import { MSWExample } from '../components/MSWExample'
import { ProjectsExample } from '../components/ProjectsExample'
import { AEMContentExample } from '../components/AEMContentExample'

export default function Home() {
  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Mock Service Worker (MSW) Demo
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            See how MSW eliminates conditional logic and provides a better developer experience
            for mocking GraphQL APIs and AEM content.
          </p>
        </div>

        {/* Comparison Section */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold text-gray-900 mb-6 text-center">
            Before vs After: Mocking Approaches
          </h2>
          <div className="grid lg:grid-cols-2 gap-8">
            <OldWayExample />
            <MSWExample />
          </div>
        </div>

        {/* Additional Examples */}
        <div className="grid lg:grid-cols-2 gap-8 mb-12">
          <div className="p-6 bg-white rounded-lg shadow-sm border">
            <ProjectsExample />
          </div>
          <div>
            <AEMContentExample />
          </div>
        </div>

        {/* Benefits Section */}
        <div className="bg-white rounded-lg shadow-sm border p-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">
            Why MSW is Better for Your Team
          </h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="p-4 bg-blue-50 rounded-lg">
              <h3 className="font-semibold text-blue-900 mb-2">🚀 Faster Development</h3>
              <p className="text-blue-700 text-sm">
                No more copying responses from Postman. Define mocks once and use everywhere.
              </p>
            </div>

            <div className="p-4 bg-green-50 rounded-lg">
              <h3 className="font-semibold text-green-900 mb-2">🧪 Better Testing</h3>
              <p className="text-green-700 text-sm">
                Same mocks work in development, testing, and Storybook. Consistent across environments.
              </p>
            </div>

            <div className="p-4 bg-purple-50 rounded-lg">
              <h3 className="font-semibold text-purple-900 mb-2">🔧 Easy Maintenance</h3>
              <p className="text-purple-700 text-sm">
                Centralized mock management. Update once, works everywhere. Version control friendly.
              </p>
            </div>

            <div className="p-4 bg-yellow-50 rounded-lg">
              <h3 className="font-semibold text-yellow-900 mb-2">🎯 Realistic Testing</h3>
              <p className="text-yellow-700 text-sm">
                Network-level mocking means your code behaves exactly like production.
              </p>
            </div>

            <div className="p-4 bg-red-50 rounded-lg">
              <h3 className="font-semibold text-red-900 mb-2">🔄 Team Collaboration</h3>
              <p className="text-red-700 text-sm">
                Share mocks easily. New team members get consistent data immediately.
              </p>
            </div>

            <div className="p-4 bg-indigo-50 rounded-lg">
              <h3 className="font-semibold text-indigo-900 mb-2">📱 Works Everywhere</h3>
              <p className="text-indigo-700 text-sm">
                Browser, Node.js, React Native. Any HTTP client works with MSW.
              </p>
            </div>
          </div>
        </div>

        {/* Implementation Guide */}
        <div className="mt-12 bg-gray-900 text-white rounded-lg p-8">
          <h2 className="text-2xl font-bold mb-6">Quick Implementation Guide</h2>

          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <h3 className="text-lg font-semibold mb-3 text-blue-300">1. Install MSW</h3>
              <pre className="bg-gray-800 p-3 rounded text-sm overflow-x-auto">
                <code>npm install msw --save-dev</code>
              </pre>
            </div>

            <div>
              <h3 className="text-lg font-semibold mb-3 text-blue-300">2. Define Handlers</h3>
              <pre className="bg-gray-800 p-3 rounded text-sm overflow-x-auto">
                <code>{`// src/mocks/handlers.ts
import { graphql, HttpResponse } from 'msw'

export const handlers = [
  graphql.query('GetUsers', () => {
    return HttpResponse.json({
      data: { users: [...] }
    })
  })
]`}</code>
              </pre>
            </div>

            <div>
              <h3 className="text-lg font-semibold mb-3 text-blue-300">3. Setup Browser Worker</h3>
              <pre className="bg-gray-800 p-3 rounded text-sm overflow-x-auto">
                <code>{`// src/mocks/browser.ts
import { setupWorker } from 'msw/browser'
import { handlers } from './handlers'

export const worker = setupWorker(...handlers)`}</code>
              </pre>
            </div>

            <div>
              <h3 className="text-lg font-semibold mb-3 text-blue-300">4. Initialize in App</h3>
              <pre className="bg-gray-800 p-3 rounded text-sm overflow-x-auto">
                <code>{`// Start MSW in development
if (process.env.NODE_ENV === 'development') {
  worker.start()
}`}</code>
              </pre>
            </div>
          </div>

          <div className="mt-6 p-4 bg-blue-900 rounded">
            <p className="text-blue-100">
              <strong>Pro tip:</strong> Check out the <code className="bg-blue-800 px-2 py-1 rounded">src/mocks/</code> folder
              in this demo to see the complete implementation!
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
