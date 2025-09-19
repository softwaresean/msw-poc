'use client'

import { useQuery } from '@apollo/client'
import { GET_AEM_CONTENT } from '../lib/graphql/queries'

interface Feature {
  title: string
  description: string
}

interface ContentFragment {
  title: string
  subtitle: string
  heroImage: string
  features: Feature[]
}

export function AEMContentExample() {
  const { data, loading, error } = useQuery(GET_AEM_CONTENT)

  if (loading) return <div className="animate-pulse">Loading AEM content...</div>
  if (error) return <div className="text-red-600">Error: {error.message}</div>

  const content: ContentFragment = data?.contentFragment

  return (
    <div className="p-6 bg-blue-50 border border-blue-200 rounded-lg">
      <h3 className="text-lg font-semibold text-blue-800 mb-4">🎨 AEM Content Fragment (Mocked)</h3>

      <div className="mb-4 p-3 bg-blue-100 rounded text-sm text-blue-700">
        <strong>This simulates your AEM model.json workflow:</strong>
        <ul className="list-disc list-inside mt-2 space-y-1">
          <li>Content fragments from AEM</li>
          <li>Dynamic content structure</li>
          <li>Easy to mock different content scenarios</li>
          <li>No need to copy/paste from Postman</li>
        </ul>
      </div>

      {content && (
        <div className="bg-white rounded-lg p-4">
          <h4 className="text-xl font-bold mb-2">{content.title}</h4>
          <p className="text-gray-600 mb-4">{content.subtitle}</p>

          <div className="grid gap-3">
            <h5 className="font-semibold">Features:</h5>
            {content.features?.map((feature: Feature, index: number) => (
              <div key={index} className="p-3 bg-gray-50 rounded">
                <div className="font-medium">{feature.title}</div>
                <div className="text-sm text-gray-600">{feature.description}</div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}