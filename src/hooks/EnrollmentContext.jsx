import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from 'react';
import { toast } from 'react-toastify';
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

  const updateStudentUser = useCallback(
    async (userId, userData) => {
      try {
        await api.put(`/users/${userId}`, userData);
        await fetchEnrollments();
        return true;
      } catch (err) {
        if (err.response?.status === 409) {
          toast.error('Este e-mail já está cadastrado para outro usuário.');
        } else {
          toast.error('Não foi possível atualizar os dados do aluno.');
        }
        return false;
      }
    },
    [fetchEnrollments],
  );

  const updateEnrollment = useCallback(
    async (enrollmentId, enrollmentData) => {
      try {
        await api.put(`/enrollments/${enrollmentId}`, enrollmentData);
        await fetchEnrollments();
        toast.success('Plano atualizado com sucesso!');
        return true;
      } catch {
        toast.error('Não foi possível atualizar o plano do aluno.');
        return false;
      }
    },
    [fetchEnrollments],
  );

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
        updateStudentUser,
        updateEnrollment,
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
