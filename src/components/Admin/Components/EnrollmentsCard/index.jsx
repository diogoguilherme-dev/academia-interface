import { useEffect, useState } from 'react';
import { faPenToSquare, faTrashCan } from '@fortawesome/free-regular-svg-icons';

import {
  ContainerButtons,
  DeleteButton,
  LinkEnrollment,
  ContainerTableEnrollments,
  Container,
  ModalContainer,
  ContentContainer,
  UpContainer,
  Find,
  HeaderRow,
  TitleHeader,
  DataRow,
  ContainerCkeckbox,
  Checkbox,
  Cell,
  StudantName,
  Status,
  ContainerActions,
  ActionButton,
  PenToSquareIcon,
  TrashCanIcon,
  ContainerInformation,
} from './styles';
import { endDateFormatter } from '../../../../utils/endDateFormatter';
import { useEnrollments } from '../../../../hooks/useEnrollments';
import { ModalUpdateEnrollment } from '../ModalUpdateEnrollment';
import { formatterCpf } from '../../../../utils/formatterCpf';

export function EnrollmentsCard({ onlyActive, onSuccess, onEdit }) {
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

  const [titles, setTitle] = useState();

  useEffect(() => {
    const loadTitle = () => {
      const titles = [
        'Aluno',
        'CPF',
        'Email',
        'Plano',
        'Data de Cadastro',
        'Status',
        'Ações',
      ];
      setTitle(titles);
    };
    loadTitle();
  }, []);

  return (
    <Container>
      {editingEnrollment && (
        <ModalContainer onClick={() => setEditingEnrollment(null)}>
          <ModalUpdateEnrollment
            isOpen={Boolean(editingEnrollment)}
            enrollment={editingEnrollment}
            onClose={() => setEditingEnrollment(null)}
            onSuccess={onSuccess}
          />
        </ModalContainer>
      )}
      <ContentContainer>
        <UpContainer>
          <Find>
            <input
              type="text"
              placeholder="Buscar Aluno ou CPF..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </Find>
          <ContainerButtons>
            <LinkEnrollment to="/cadastro">
              <span>+</span> Nova Matrícula
            </LinkEnrollment>
            {selectedIds?.length > 0 && (
              <DeleteButton type="button" onClick={handleBulkDelete}>
                Excluir usuários ({selectedIds.length})
              </DeleteButton>
            )}
          </ContainerButtons>
        </UpContainer>

        <ContainerTableEnrollments>
          <HeaderRow>
            {titles &&
              titles.map((title, index) => (
                <TitleHeader key={index}>
                  <p>{title}</p>
                </TitleHeader>
              ))}
          </HeaderRow>

          {enrollments?.map((enrollment) => (
            <DataRow key={enrollment.id}>
              <Cell>
                <ContainerCkeckbox>
                  <Checkbox
                    checked={Boolean(
                      selectedIds?.includes(enrollment.user?.id),
                    )}
                    onChange={() => handleToggleSelect(enrollment.user?.id)}
                  />
                </ContainerCkeckbox>
                <StudantName title={enrollment.user?.name}>
                  {enrollment.user?.name}
                </StudantName>
              </Cell>
              <Cell>
                <p>{formatterCpf(enrollment.user?.cpf)}</p>
              </Cell>
              <Cell>
                <p>{enrollment.user?.email}</p>
              </Cell>
              <Cell>
                <p>{enrollment.plan?.name}</p>
              </Cell>
              <Cell>
                <p>{endDateFormatter(enrollment.end_date)}</p>
              </Cell>
              <Cell>
                <Status $status={enrollment.active}>
                  <p>{enrollment.active ? 'Ativo' : 'Inativo'}</p>
                </Status>
              </Cell>
              <Cell>
                <ContainerActions>
                  <ActionButton
                    className="edit"
                    title="Editar aluno"
                    onClick={() => setEditingEnrollment(enrollment)}
                  >
                    <PenToSquareIcon icon={faPenToSquare} />
                  </ActionButton>
                  <ActionButton
                    className="delete"
                    title="Excluir aluno"
                    onClick={() => handleDeleteUser(enrollment.user?.id)}
                  >
                    <TrashCanIcon icon={faTrashCan} />
                  </ActionButton>
                </ContainerActions>
              </Cell>
            </DataRow>
          ))}

          <ContainerInformation>
            <p>Exibindo {enrollments?.length || 0} alunos</p>
          </ContainerInformation>
        </ContainerTableEnrollments>
      </ContentContainer>
    </Container>
  );
}
