import {
  createContext,
  useCallback,
  useContext,
  useRef,
  useState,
} from 'react';
import { api } from '../services/api';
import { toast } from 'react-toastify';
import {
  enrollmentIdSchema,
  updateEnrollmentSchema,
} from '../utils/schemas/enrollmentSchema';
import {
  bulkDeleteUsersSchema,
  updateUpdateSchema,
  userIdSchema,
} from '../utils/schemas/userSchema';
import * as Yup from 'yup';

const EnrollmentContext = createContext({});

export function EnrollmentProvider({ children }) {
  const [enrollments, setEnrollments] = useState([]);
  const [loading, setLoading] = useState(false);

  const hasFetched = useRef();
  const isFetching = useRef();

  const fetchEnrollments = useCallback(async (force = false) => {
    if (hasFetched.current && !force) return;
    if (isFetching.current) return;

    try {
      isFetching.current = true;
      setLoading(true);

      const response = await api.get('/enrollments');

      setEnrollments(response.data);
      hasFetched.current = true;
    } catch (error) {
      toast.error('Falha ao carregar matrículas. Tente novamente.');
    } finally {
      isFetching.current = false;
      setLoading(false);
    }
  }, []);

  async function updateStudentUser(userId, userData) {
    try {
      const validatedId = await userIdSchema.validate(userId);
      const validatedData = await updateUpdateSchema.validate(userData, {
        abortEarly: false,
        stripUnknown: true,
      });

      const response = await api.put(`/users/${validatedId}`, validatedData);
      const updatedUser = response.data.user || response.data;

      setEnrollments((prev) =>
        prev.map((item) =>
          item.user?.id === validatedId
            ? { ...item, user: { ...item.user, ...updatedUser } }
            : item,
        ),
      );

      return true;
    } catch (error) {
      if (error instanceof Yup.ValidationError) {
        toast.error(error.errors[0]);
        return false;
      }

      const message =
        error.response?.data?.message || 'Erro ao atualizar dados do aluno.';
      toast.error(message);

      return false;
    }
  }

  async function updateEnrollment(id, enrollmentData) {
    try {
      const validatedId = await enrollmentIdSchema.validate(id);
      const validateData = await updateEnrollmentSchema.validate(
        enrollmentData,
        {
          abortEarly: false,
          stripUnknown: true,
        },
      );

      const response = await api.put(
        `/enrollments/${validatedId}`,
        validateData,
      );

      const updated =
        response.data.updatedEnrollment ||
        response.data.enrollment ||
        response.data;

      setEnrollments((prev) =>
        prev.map((item) =>
          item.id === validatedId ? { ...item, ...updated } : item,
        ),
      );

      toast.success('Matrícula atualizada com sucesso!');
      return true;
    } catch (error) {
      if (error instanceof Yup.ValidationError) {
        toast.error(error.errors[0]);
        return false;
      }

      const message =
        error.response?.data?.message ||
        error.response?.data?.error ||
        'Não foi possível atualizar a matrícula.';
      toast.error(message);
      return false;
    }
  }

  async function deleteUser(userId) {
    try {
      const validatedId = await userIdSchema.validate(userId);

      await api.delete(`/users/${validatedId}`);

      setEnrollments((prev) =>
        prev.filter((item) => item.user?.id !== validatedId),
      );
      toast.success('Usuário excluído com sucesso!');
      return true;
    } catch (error) {
      toast.error('Erro ao excluir usuário.');
      return false;
    }
  }

  async function bulkDeleteUsers(ids) {
    try {
      const validatedId = await bulkDeleteUsersSchema.validate(
        { ids },
        {
          abortEarly: false,
          stripUnknown: true,
        },
      );

      await api.delete('/users/bulk', {
        data: validatedId,
      });

      setEnrollments((prev) =>
        prev.filter((item) => !validatedId.includes(item.user?.id)),
      );
      toast.success('Usuários deletados com sucesso!');
      return true;
    } catch (error) {
      toast.error('Erro ao excluir usuários selecionados.');
      return false;
    }
  }

  return (
    <EnrollmentContext.Provider
      value={{
        enrollments,
        setEnrollments,
        loading,
        fetchEnrollments,
        updateStudentUser,
        updateEnrollment,
        deleteUser,
        bulkDeleteUsers,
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
      'useEnrollmentContext deve ser usado dentro de um EnrollmentProvider',
    );
  }

  return context;
}
