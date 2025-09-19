'use client'

import { useState, useEffect } from 'react'

interface User {
  id: string
  name: string
  email: string
  role: string
}

// This represents the OLD WAY - with conditional logic for local development
export function OldWayExample() {
  const [users, setUsers] = useState<User[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchUsers = async () => {
      setLoading(true)

      // 🚨 THE PROBLEM: Conditional logic scattered throughout components
      if (process.env.NODE_ENV === 'development' || process.env.NEXT_PUBLIC_USE_MOCKS === 'true') {
        // Local mock data - this gets out of sync with real API
        const mockData = [
          { id: '1', name: 'Mock User 1', email: 'mock1@example.com', role: 'Developer' },
          { id: '2', name: 'Mock User 2', email: 'mock2@example.com', role: 'Designer' },
        ]

        // Simulate network delay
        setTimeout(() => {
          setUsers(mockData)
          setLoading(false)
        }, 500)
      } else {
        try {
          // Real API call
          const response = await fetch('/api/users')
          const data = await response.json()
          setUsers(data.users)
        } catch (error) {
          console.error('Failed to fetch users:', error)
          setUsers([])
        } finally {
          setLoading(false)
        }
      }
    }

    fetchUsers()
  }, [])

  if (loading) {
    return (
      <div className="p-6 bg-red-50 border border-red-200 rounded-lg">
        <h3 className="text-lg font-semibold text-red-800 mb-4">❌ Old Way (with conditional logic)</h3>
        <div className="animate-pulse">Loading users...</div>
      </div>
    )
  }

  return (
    <div className="p-6 bg-red-50 border border-red-200 rounded-lg">
      <h3 className="text-lg font-semibold text-red-800 mb-4">❌ Old Way (with conditional logic)</h3>
      <div className="mb-4 p-3 bg-red-100 rounded text-sm text-red-700">
        <strong>Problems with this approach:</strong>
        <ul className="list-disc list-inside mt-2 space-y-1">
          <li>Conditional logic scattered throughout components</li>
          <li>Mock data gets out of sync with real API structure</li>
          <li>Hard to test different scenarios</li>
          <li>Environment-specific code in business logic</li>
          <li>Difficult to share mocks between team members</li>
        </ul>
      </div>

      <div className="space-y-2">
        {users.map((user) => (
          <div key={user.id} className="p-3 bg-white rounded border">
            <div className="font-medium">{user.name}</div>
            <div className="text-sm text-gray-600">{user.email}</div>
            <div className="text-xs text-gray-500">{user.role}</div>
          </div>
        ))}
      </div>
    </div>
  )
}