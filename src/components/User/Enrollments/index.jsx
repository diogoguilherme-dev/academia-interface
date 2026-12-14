import { useEffect, useState } from 'react';
import {
  faArrowRight,
  faCircle,
  faCreditCard,
  faUserShield,
} from '@fortawesome/free-solid-svg-icons';
import { toast } from 'react-toastify';
import { useUser } from '../../../hooks/UserContext';
import { api } from '../../../services/api';
import { valueFormatter } from '../../../utils/valueFormatter';
import { endDateFormatter } from '../../../utils/endDateFormatter';
import {
  EnrollmentsContainer,
  ContentEnrollmentsContainer,
  TitleContainer,
  CreditCardIcon,
  ContainerStatusEnrollment,
  StatusEnrollment,
  AdminBadge,
  PointIcon,
  EnrollmentValues,
  EnrollmentsButtons,
  AdminPanelLink,
  ArrowIcon,
} from './styles';

export function Enrollments() {
  const { userInfo } = useUser();
  const isAdmin = Boolean(userInfo?.admin);

  const [enrollment, setEnrollment] = useState(null);
  const [planName, setPlanName] = useState('');
  const [planPrice, setPlanPrice] = useState('');
  const [loading, setLoading] = useState(!isAdmin);

  useEffect(() => {
    if (isAdmin) return;

    async function loadEnrollment() {
      try {
        const { data } = await api.get('/enrollments/me');
        setEnrollment(data);
        setPlanName(data?.plan?.name || 'Sem plano');
        setPlanPrice(valueFormatter(data?.plan?.value || 0));
      } catch {
        setEnrollment(null);
        setPlanName('Sem plano vinculado');
        setPlanPrice(valueFormatter(0));
      } finally {
        setLoading(false);
      }
    }

    loadEnrollment();
  }, [isAdmin]);

  function handleActionNotice(actionName) {
    toast.info(
      `${actionName} estará disponível em breve. Para alterações imediatas, procure a recepção.`,
    );
  }

  if (isAdmin) {
    return (
      <EnrollmentsContainer aria-labelledby="admin-access-title">
        <ContentEnrollmentsContainer>
          <TitleContainer>
            <CreditCardIcon icon={faUserShield} aria-hidden="true" />
            <h2 id="admin-access-title" className="name">
              Acesso Administrativo
            </h2>
          </TitleContainer>

          <ContainerStatusEnrollment>
            <h3 className="plan">Administrador</h3>
            <AdminBadge role="status">
              <PointIcon $active icon={faCircle} aria-hidden="true" />
              <span>Isento de matrícula</span>
            </AdminBadge>
          </ContainerStatusEnrollment>

          <EnrollmentValues>
            <p>
              Contas administrativas não possuem plano ou cobrança mensal
              vinculada.
            </p>
            <p>
              Permissão:
              <span>Gestão completa da academia</span>
            </p>
          </EnrollmentValues>

          <EnrollmentsButtons>
            <AdminPanelLink to="/admin/dashboard">
              Acessar Painel Admin
              <ArrowIcon icon={faArrowRight} aria-hidden="true" />
            </AdminPanelLink>
          </EnrollmentsButtons>
        </ContentEnrollmentsContainer>
      </EnrollmentsContainer>
    );
  }

  return (
    <EnrollmentsContainer
      id="minha-matricula"
      aria-labelledby="enrollment-section-title"
    >
      <ContentEnrollmentsContainer>
        <TitleContainer>
          <CreditCardIcon icon={faCreditCard} aria-hidden="true" />
          <h2 id="enrollment-section-title" className="name">
            Sua matrícula
          </h2>
        </TitleContainer>

        <ContainerStatusEnrollment>
          <h3 className="plan">{loading ? 'Carregando...' : planName}</h3>
          <StatusEnrollment $active={enrollment?.active} role="status">
            <PointIcon
              $active={enrollment?.active}
              icon={faCircle}
              aria-hidden="true"
            />
            <span>{enrollment?.active ? 'Ativo' : 'Inativo'}</span>
          </StatusEnrollment>
        </ContainerStatusEnrollment>

        <EnrollmentValues>
          <p>
            {enrollment?.active
              ? 'Próximo vencimento:'
              : 'Plano inválido desde:'}
            <span>
              {enrollment?.end_date
                ? endDateFormatter(enrollment.end_date)
                : '--/--/----'}
            </span>
          </p>
          <p>
            Valor:
            <span>{planPrice || 'R$ 0,00'}</span>
          </p>
        </EnrollmentValues>

        <EnrollmentsButtons>
          <button
            type="button"
            className="primary-action"
            onClick={() => handleActionNotice('Pagamento online')}
          >
            Pagar Fatura
          </button>
          <button
            type="button"
            className="secondary-action"
            onClick={() => handleActionNotice('Solicitação de upgrade')}
          >
            Fazer Upgrade
          </button>
        </EnrollmentsButtons>
      </ContentEnrollmentsContainer>
    </EnrollmentsContainer>
  );
}
