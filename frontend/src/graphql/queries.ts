import { gql } from '@apollo/client';

export const ME_QUERY = gql`
  query Me {
    me {
      id
      name
      email
      role
      agency {
        id
        name
        logo
      }
    }
  }
`;

export const LOGIN_MUTATION = gql`
  mutation Login($email: String!, $password: String!) {
    login(email: $email, password: $password) {
      token
      user {
        id
        name
        email
        role
        agency {
          id
          name
        }
      }
    }
  }
`;

export const LOGOUT_MUTATION = gql`
  mutation Logout {
    logout
  }
`;

export const PROPERTIES_QUERY = gql`
  query Properties($agencyId: ID, $status: String, $city: String) {
    properties(agencyId: $agencyId, status: $status, city: $city) {
      id
      title
      price
      currency
      address
      city
      status
      type
      bedrooms
      bathrooms
      media {
        id
        url
      }
    }
  }
`;

export const PROPERTY_DETAIL_QUERY = gql`
  query Property($id: ID!) {
    property(id: $id) {
      id
      title
      description
      price
      currency
      address
      city
      country
      bedrooms
      bathrooms
      livingArea
      landArea
      features
      amenities
      status
      media {
        id
        url
        title
      }
      leads {
        id
        firstName
        lastName
        email
        status
      }
    }
  }
`;

export const CREATE_PROPERTY_MUTATION = gql`
  mutation CreateProperty($input: CreatePropertyInput!) {
    createProperty(input: $input) {
      id
      title
      price
      address
      city
      status
    }
  }
`;

export const LEADS_QUERY = gql`
  query Leads($agencyId: ID!) {
    leads(agencyId: $agencyId) {
      id
      firstName
      lastName
      email
      phone
      status
      property {
        id
        title
      }
      assignedTo {
        id
        name
      }
      createdAt
    }
  }
`;

export const CREATE_LEAD_MUTATION = gql`
  mutation CreateLead($input: CreateLeadInput!) {
    createLead(input: $input) {
      id
      firstName
      lastName
      email
      status
    }
  }
`;
