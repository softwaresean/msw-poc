import { graphql, HttpResponse } from 'msw'

// Mock data that simulates your typical API responses
const mockUsers = [
  { id: '1', name: 'John Doe', email: 'john@example.com', role: 'Developer' },
  { id: '2', name: 'Jane Smith', email: 'jane@example.com', role: 'Designer' },
  { id: '3', name: 'Mike Johnson', email: 'mike@example.com', role: 'Product Manager' },
]

const mockProjects = [
  {
    id: '1',
    title: 'E-commerce Platform',
    description: 'Building a modern e-commerce solution',
    status: 'IN_PROGRESS',
    assignedUsers: ['1', '2']
  },
  {
    id: '2',
    title: 'Mobile App Redesign',
    description: 'Redesigning the mobile application UI/UX',
    status: 'COMPLETED',
    assignedUsers: ['2', '3']
  },
]

export const handlers = [
  // GraphQL query for getting users
  graphql.query('GetUsers', () => {
    return HttpResponse.json({
      data: {
        users: mockUsers
      }
    })
  }),

  // GraphQL query for getting projects
  graphql.query('GetProjects', () => {
    return HttpResponse.json({
      data: {
        projects: mockProjects
      }
    })
  }),

  // GraphQL query for getting a specific user
  graphql.query('GetUser', ({ variables }) => {
    const { id } = variables as { id: string }
    const user = mockUsers.find(u => u.id === id)

    if (!user) {
      return HttpResponse.json({
        errors: [{ message: 'User not found' }]
      })
    }

    return HttpResponse.json({
      data: {
        user
      }
    })
  }),

  // GraphQL mutation for creating a user
  graphql.mutation('CreateUser', ({ variables }) => {
    const { input } = variables as { input: { name: string; email: string; role: string } }
    const newUser = {
      id: String(mockUsers.length + 1),
      ...input
    }

    mockUsers.push(newUser)

    return HttpResponse.json({
      data: {
        createUser: newUser
      }
    })
  }),

  // Simulate AEM model.json endpoint
  graphql.query('GetAEMContent', () => {
    return HttpResponse.json({
      data: {
        contentFragment: {
          title: 'Welcome to Our Platform',
          subtitle: 'Experience the future of development',
          heroImage: '/hero-image.jpg',
          features: [
            { title: 'Fast Development', description: 'Build faster with modern tools' },
            { title: 'Reliable Testing', description: 'Test with confidence using MSW' },
            { title: 'Easy Deployment', description: 'Deploy anywhere with ease' }
          ]
        }
      }
    })
  }),
]