import { useState, useEffect } from 'react';
import { useQuery, useMutation } from '@apollo/client';
import { ME_QUERY, LOGIN_MUTATION, LOGOUT_MUTATION } from '../graphql/queries';

export interface User {
  id: string;
  name: string;
  email: string;
  role: string;
  agency: {
    id: string;
    name: string;
  };
}

export function useAuth() {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  const { data, loading: queryLoading } = useQuery(ME_QUERY, {
    skip: !localStorage.getItem('token'),
  });

  const [loginMutation] = useMutation(LOGIN_MUTATION);
  const [logoutMutation] = useMutation(LOGOUT_MUTATION);

  useEffect(() => {
    if (data?.me) {
      setUser(data.me);
    }
    setLoading(queryLoading);
  }, [data, queryLoading]);

  const login = async (email: string, password: string) => {
    const result = await loginMutation({
      variables: { email, password },
    });
    const token = result.data.login.token;
    localStorage.setItem('token', token);
    setUser(result.data.login.user);
    return result.data.login.user;
  };

  const logout = async () => {
    await logoutMutation();
    localStorage.removeItem('token');
    setUser(null);
  };

  return { user, loading, login, logout };
}
