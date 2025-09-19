'use client'

import { useQuery, useMutation } from '@apollo/client'
import { useState } from 'react'
import { GET_USERS, CREATE_USER } from '../lib/graphql/queries'

interface User {
  id: string
  name: string
  email: string
  role: string
}

// This represents the NEW WAY - clean component with MSW handling mocking
export function MSWExample() {
  const { data, loading, error } = useQuery(GET_USERS)
  const [createUser] = useMutation(CREATE_USER)
  const [showCreateForm, setShowCreateForm] = useState(false)
  const [formData, setFormData] = useState({ name: '', email: '', role: 'Developer' })

  const handleCreateUser = async (e: React.FormEvent) => {
    e.preventDefault()
    try {
      await createUser({
        variables: { input: formData },
        refetchQueries: [{ query: GET_USERS }]
      })
      setFormData({ name: '', email: '', role: 'Developer' })
      setShowCreateForm(false)
    } catch (error) {
      console.error('Failed to create user:', error)
    }
  }

  if (loading) {
    return (
      <div className="p-6 bg-green-50 border border-green-200 rounded-lg">
        <h3 className="text-lg font-semibold text-green-800 mb-4">✅ MSW Way (clean & consistent)</h3>
        <div className="animate-pulse">Loading users...</div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="p-6 bg-green-50 border border-green-200 rounded-lg">
        <h3 className="text-lg font-semibold text-green-800 mb-4">✅ MSW Way (clean & consistent)</h3>
        <div className="text-red-600">Error: {error.message}</div>
      </div>
    )
  }

  return (
    <div className="p-6 bg-green-50 border border-green-200 rounded-lg">
      <h3 className="text-lg font-semibold text-green-800 mb-4">✅ MSW Way (clean & consistent)</h3>

      <div className="mb-4 p-3 bg-green-100 rounded text-sm text-green-700">
        <strong>Benefits of MSW approach:</strong>
        <ul className="list-disc list-inside mt-2 space-y-1">
          <li>No conditional logic in components</li>
          <li>Same code works in all environments</li>
          <li>Easy to test different scenarios</li>
          <li>Centralized mock management</li>
          <li>Network-level mocking (works with any HTTP client)</li>
          <li>Easy to share and version control mocks</li>
        </ul>
      </div>

      <div className="flex justify-between items-center mb-4">
        <h4 className="font-medium">Users from GraphQL API</h4>
        <button
          onClick={() => setShowCreateForm(!showCreateForm)}
          className="px-3 py-1 bg-green-600 text-white rounded text-sm hover:bg-green-700"
        >
          Add User
        </button>
      </div>

      {showCreateForm && (
        <form onSubmit={handleCreateUser} className="mb-4 p-3 bg-white rounded border">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            <input
              type="text"
              placeholder="Name"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              className="px-3 py-2 border rounded"
              required
            />
            <input
              type="email"
              placeholder="Email"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              className="px-3 py-2 border rounded"
              required
            />
            <select
              value={formData.role}
              onChange={(e) => setFormData({ ...formData, role: e.target.value })}
              className="px-3 py-2 border rounded"
            >
              <option value="Developer">Developer</option>
              <option value="Designer">Designer</option>
              <option value="Product Manager">Product Manager</option>
            </select>
          </div>
          <div className="mt-3 flex gap-2">
            <button
              type="submit"
              className="px-4 py-2 bg-blue-600 text-white rounded text-sm hover:bg-blue-700"
            >
              Create User
            </button>
            <button
              type="button"
              onClick={() => setShowCreateForm(false)}
              className="px-4 py-2 bg-gray-300 text-gray-700 rounded text-sm hover:bg-gray-400"
            >
              Cancel
            </button>
          </div>
        </form>
      )}

      <div className="space-y-2">
        {data?.users?.map((user: User) => (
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