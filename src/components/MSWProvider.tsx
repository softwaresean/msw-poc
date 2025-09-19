'use client'

import { useEffect, useState } from 'react'

export function MSWProvider({ children }: { children: React.ReactNode }) {
  const [mswReady, setMswReady] = useState(false)

  useEffect(() => {
    const initMSW = async () => {
      // Only initialize MSW in development or when explicitly enabled
      const shouldEnableMSW = process.env.NODE_ENV === 'development' ||
                             process.env.NEXT_PUBLIC_ENABLE_MSW === 'true'

      if (typeof window !== 'undefined' && shouldEnableMSW) {
        const { worker } = await import('../mocks/browser')
        await worker.start({
          onUnhandledRequest: 'bypass',
          quiet: false, // Set to true to reduce console logs
        })
        console.log('🔧 MSW is running - API calls will be mocked')
        setMswReady(true)
      } else {
        // MSW not needed, proceed immediately
        setMswReady(true)
      }
    }

    initMSW()
  }, [])

  if (!mswReady) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Initializing MSW...</p>
        </div>
      </div>
    )
  }

  return <>{children}</>
}