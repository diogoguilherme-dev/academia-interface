import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from 'react';
import { api } from '../services/api';
import { useUser } from './UserContext';

const EnrollmentContext = createContext({});

export function EnrollmentProvider({ children }) {
  const { userInfo } = useUser();
  const [enrollments, setEnrollments] = useState([]);
  const [loading, setLoading] = useState(false);

  const fetchEnrollments = useCallback(async () => {
    try {
      setLoading(true);
      const { data } = await api.get('/enrollments');
      setEnrollments(Array.isArray(data) ? data : []);
    } catch {
      setEnrollments([]);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (userInfo?.admin) {
      fetchEnrollments();
    }
  }, [userInfo?.admin, fetchEnrollments]);

  return (
    <EnrollmentContext.Provider
      value={{
        enrollments,
        setEnrollments,
        loading,
        fetchEnrollments,
      }}
    >
      {children}
    </EnrollmentContext.Provider>
  );
}

export function useEnrollmentContext() {
  const context = useContext(EnrollmentContext);

  if (!context) {
    throw new Error(
      'useEnrollmentContext must be used within an EnrollmentProvider',
    );
  }

  return context;
}
