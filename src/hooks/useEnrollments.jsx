import { useMemo, useState } from 'react';
import { toast } from 'react-toastify';
import { api } from '../services/api';
import { useEnrollmentContext } from './EnrollmentContext';

export function useEnrollments({ onlyActive = false } = {}) {
  const { enrollments, fetchEnrollments } = useEnrollmentContext();

  const [search, setSearch] = useState('');
  const [selectedIds, setSelectedIds] = useState([]);
  const [editingEnrollment, setEditingEnrollment] = useState(null);

  const filteredEnrollments = useMemo(() => {
    const normalizedSearch = search.trim().toLowerCase();
    const numericSearch = search.replace(/\D/g, '');

    return enrollments.filter((enrollment) => {
      if (onlyActive && !enrollment.active) {
        return false;
      }

      if (!normalizedSearch) {
        return true;
      }

      const studentName = (enrollment.user?.name || '').toLowerCase();
      const studentCpf = String(enrollment.user?.cpf || '').replace(/\D/g, '');

      const matchesName = studentName.includes(normalizedSearch);
      const matchesCpf =
        numericSearch.length > 0 && studentCpf.includes(numericSearch);

      return matchesName || matchesCpf;
    });
  }, [enrollments, onlyActive, search]);

  function handleToggleSelect(userId) {
    if (!userId) return;

    setSelectedIds((prev) =>
      prev.includes(userId)
        ? prev.filter((id) => id !== userId)
        : [...prev, userId],
    );
  }

  async function handleDeleteUser(userId) {
    if (!userId) return;

    try {
      await api.delete(`/users/${userId}`);
      setSelectedIds((prev) => prev.filter((id) => id !== userId));
      await fetchEnrollments();
      toast.success('Aluno excluído com sucesso!');
    } catch {
      toast.error('Não foi possível excluir o aluno.');
    }
  }

  async function handleBulkDelete() {
    if (selectedIds.length === 0) return;

    try {
      await Promise.all(selectedIds.map((id) => api.delete(`/users/${id}`)));
      setSelectedIds([]);
      await fetchEnrollments();
      toast.success('Alunos excluídos com sucesso!');
    } catch {
      toast.error('Erro ao excluir os alunos selecionados.');
    }
  }

  return {
    enrollments: filteredEnrollments,
    search,
    setSearch,
    selectedIds,
    editingEnrollment,
    setEditingEnrollment,
    handleToggleSelect,
    handleBulkDelete,
    handleDeleteUser,
  };
}
