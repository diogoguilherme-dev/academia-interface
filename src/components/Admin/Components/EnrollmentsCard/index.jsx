import { useState } from 'react';
import { faPenToSquare, faTrashCan } from '@fortawesome/free-regular-svg-icons';
import { endDateFormatter } from '../../../../utils/endDateFormatter';
import { useEnrollments } from '../../../../hooks/useEnrollments';
import { ModalNewEnrollment } from '../ModalNewEnrollment';
import { ModalUpdateEnrollment } from '../ModalUpdateEnrollment';
import { formatterCpf } from '../../../../utils/formatterCpf';
import {
  Container,
  ModalOverlay,
  ContentContainer,
  UpContainer,
  Find,
  ContainerButtons,
  NewEnrollmentButton,
  DeleteButton,
  TableWrapper,
  EnrollmentsTable,
  StudentCell,
  Checkbox,
  StudentName,
  StatusBadge,
  ContainerActions,
  ActionButton,
  PenToSquareIcon,
  TrashCanIcon,
  ContainerInformation,
} from './styles';

export function EnrollmentsCard({ onlyActive, onSuccess }) {
  const [isNewModalOpen, setIsNewModalOpen] = useState(false);

  const {
    enrollments,
    search,
    setSearch,
    selectedIds,
    editingEnrollment,
    setEditingEnrollment,
    handleToggleSelect,
    handleBulkDelete,
    handleDeleteUser,
  } = useEnrollments({ onlyActive });

  return (
    <Container>
      {isNewModalOpen && (
        <ModalOverlay onClick={() => setIsNewModalOpen(false)}>
          <ModalNewEnrollment
            isOpen={isNewModalOpen}
            onClose={() => setIsNewModalOpen(false)}
            onSuccess={onSuccess}
          />
        </ModalOverlay>
      )}

      {editingEnrollment && (
        <ModalOverlay onClick={() => setEditingEnrollment(null)}>
          <ModalUpdateEnrollment
            isOpen={Boolean(editingEnrollment)}
            enrollment={editingEnrollment}
            onClose={() => setEditingEnrollment(null)}
            onSuccess={onSuccess}
          />
        </ModalOverlay>
      )}

      <ContentContainer>
        <UpContainer>
          <Find>
            <input
              type="search"
              aria-label="Buscar aluno ou CPF"
              placeholder="Buscar Aluno ou CPF..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </Find>

          <ContainerButtons>
            <NewEnrollmentButton
              type="button"
              onClick={() => setIsNewModalOpen(true)}
            >
              <span>+</span> Nova Matrícula
            </NewEnrollmentButton>

            {selectedIds?.length > 0 && (
              <DeleteButton type="button" onClick={handleBulkDelete}>
                Excluir ({selectedIds.length})
              </DeleteButton>
            )}
          </ContainerButtons>
        </UpContainer>

        <TableWrapper>
          <EnrollmentsTable>
            <thead>
              <tr>
                <th scope="col">Aluno</th>
                <th scope="col">CPF</th>
                <th scope="col">Email</th>
                <th scope="col">Plano</th>
                <th scope="col">Vencimento</th>
                <th scope="col">Status</th>
                <th scope="col">Ações</th>
              </tr>
            </thead>

            <tbody>
              {enrollments?.map((enrollment) => {
                const studentName = enrollment.user?.name || 'Sem nome';

                return (
                  <tr key={enrollment.id}>
                    <td data-label="Aluno">
                      <StudentCell>
                        <Checkbox
                          aria-label={`Selecionar ${studentName}`}
                          checked={Boolean(
                            selectedIds?.includes(enrollment.user?.id),
                          )}
                          onChange={() =>
                            handleToggleSelect(enrollment.user?.id)
                          }
                        />
                        <StudentName title={studentName}>
                          {studentName}
                        </StudentName>
                      </StudentCell>
                    </td>

                    <td data-label="CPF">
                      {formatterCpf(enrollment.user?.cpf)}
                    </td>

                    <td data-label="Email" className="email-cell">
                      {enrollment.user?.email}
                    </td>

                    <td data-label="Plano" className="plan-cell">
                      {enrollment.plan?.name}
                    </td>

                    <td data-label="Vencimento">
                      {endDateFormatter(enrollment.end_date)}
                    </td>

                    <td data-label="Status">
                      <StatusBadge $status={enrollment.active}>
                        {enrollment.active ? 'Ativo' : 'Inativo'}
                      </StatusBadge>
                    </td>

                    <td data-label="Ações">
                      <ContainerActions>
                        <ActionButton
                          type="button"
                          className="edit"
                          title="Editar aluno"
                          aria-label={`Editar ${studentName}`}
                          onClick={() => setEditingEnrollment(enrollment)}
                        >
                          <PenToSquareIcon icon={faPenToSquare} />
                        </ActionButton>
                        <ActionButton
                          type="button"
                          className="delete"
                          title="Excluir aluno"
                          aria-label={`Excluir ${studentName}`}
                          onClick={() => handleDeleteUser(enrollment.user?.id)}
                        >
                          <TrashCanIcon icon={faTrashCan} />
                        </ActionButton>
                      </ContainerActions>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </EnrollmentsTable>
        </TableWrapper>

        <ContainerInformation>
          <p>Exibindo {enrollments?.length || 0} alunos</p>
        </ContainerInformation>
      </ContentContainer>
    </Container>
  );
}
