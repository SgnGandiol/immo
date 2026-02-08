import { useQuery } from '@apollo/client';
import gql from 'graphql-tag';

const AGENCY_BY_DOMAIN_QUERY = gql`
  query AgencyByDomain {
    agencyByDomain {
      id
      name
      domain
      subdomain
      email
      phone
      address
      city
      logo
      website
      settings
    }
  }
`;

export function useAgency() {
  const { data, loading, error } = useQuery(AGENCY_BY_DOMAIN_QUERY);

  return {
    agency: data?.agencyByDomain || null,
    loading,
    error,
  };
}
