'use client'

import { useQuery } from '@apollo/client'
import { GET_PROJECTS } from '../lib/graphql/queries'

interface Project {
  id: string
  title: string
  description: string
  status: string
  assignedUsers: string[]
}

export function ProjectsExample() {
  const { data, loading, error } = useQuery(GET_PROJECTS)

  if (loading) return <div className="animate-pulse">Loading projects...</div>
  if (error) return <div className="text-red-600">Error: {error.message}</div>

  return (
    <div className="space-y-4">
      <h4 className="font-medium text-lg">Projects</h4>
      <div className="grid gap-4">
        {data?.projects?.map((project: Project) => (
          <div key={project.id} className="p-4 bg-white rounded-lg border shadow-sm">
            <div className="flex justify-between items-start mb-2">
              <h5 className="font-semibold">{project.title}</h5>
              <span className={`px-2 py-1 rounded text-xs font-medium ${
                project.status === 'COMPLETED'
                  ? 'bg-green-100 text-green-800'
                  : 'bg-yellow-100 text-yellow-800'
              }`}>
                {project.status.replace('_', ' ')}
              </span>
            </div>
            <p className="text-gray-600 text-sm mb-2">{project.description}</p>
            <div className="text-xs text-gray-500">
              Assigned to: {project.assignedUsers.length} user(s)
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}