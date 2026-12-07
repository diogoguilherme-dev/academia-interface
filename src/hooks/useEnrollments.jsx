import { useCallback, useEffect, useMemo, useState } from 'react';
import { api } from '../services/api';
import { toast } from 'react-toastify';
import { useEnrollmentContext } from './EnrollmentContext';

export function useEnrollments({ onlyActive = false, onSuccess } = {}) {
  const {
    enrollments,
    setEnrollments,
    loading,
    fetchEnrollments,
    updateEnrollment,
    deleteUser,
    bulkDeleteUsers,
  } = useEnrollmentContext();

  const [search, setSearch] = useState('');
  const [selectedIds, setSelectedIds] = useState([]);
  const [editingEnrollment, setEditingEnrollment] = useState(null);

  useEffect(() => {
    fetchEnrollments();
  }, [fetchEnrollments]);

  const filteredEnrollments = useMemo(() => {
    const term = search.trim().toLowerCase();

    return enrollments.filter(
      (item) => {
        if (onlyActive && !item.active) return false;

        if (!term) return true;

        const userName = item.user?.name?.toLowerCase() || '';
        const userCpf = item.user?.cpf || '';

        return userName.includes(term) || userCpf.includes(term);
      },
      [enrollments, onlyActive, search],
    );
  });

  function handleToggleSelect(userId) {
    if (!userId) return;

    setSelectedIds((prev) =>
      prev.includes(userId)
        ? prev.filter((id) => id !== userId)
        : [...prev, userId],
    );
  }

  async function handleBulkDelete() {
    if (selectedIds.length === 0) return;

    const success = await bulkDeleteUsers(selectedIds);
    if (success) {
      setSelectedIds([]);
      onSuccess?.();
    }
  }

  async function handleDeleteUser(userId) {
    const success = await deleteUser(userId);
    if (success) {
      setSelectedIds((prev) => prev.filter((id) => id !== userId));
      onSuccess?.();
    }
  }

  async function handleUpdateEnrollment(id, data) {
    const success = await updateEnrollment(id, data);
    if (success) {
      onSuccess?.();
    }
    return success;
  }

  return {
    enrollments: filteredEnrollments,
    setEnrollments,
    loading,
    fetchEnrollments,
    search,
    setSearch,
    selectedIds,
    setSelectedIds,
    handleToggleSelect,
    handleBulkDelete,
    handleDeleteUser,
    handleUpdateEnrollment,
    editingEnrollment,
    setEditingEnrollment,
  };
}
