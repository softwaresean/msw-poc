import { gql } from '@apollo/client'

export const GET_USERS = gql`
  query GetUsers {
    users {
      id
      name
      email
      role
    }
  }
`

export const GET_USER = gql`
  query GetUser($id: ID!) {
    user(id: $id) {
      id
      name
      email
      role
    }
  }
`

export const GET_PROJECTS = gql`
  query GetProjects {
    projects {
      id
      title
      description
      status
      assignedUsers
    }
  }
`

export const CREATE_USER = gql`
  mutation CreateUser($input: CreateUserInput!) {
    createUser(input: $input) {
      id
      name
      email
      role
    }
  }
`

export const GET_AEM_CONTENT = gql`
  query GetAEMContent {
    contentFragment {
      title
      subtitle
      heroImage
      features {
        title
        description
      }
    }
  }
`