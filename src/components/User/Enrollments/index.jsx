import { useEffect, useState } from 'react';
import { faCircle, faCreditCard } from '@fortawesome/free-solid-svg-icons';
import { toast } from 'react-toastify';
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
  PointIcon,
  EnrollmentValues,
  EnrollmentsButtons,
} from './styles';

export function Enrollments() {
  const [enrollment, setEnrollment] = useState(null);
  const [planName, setPlanName] = useState('');
  const [planPrice, setPlanPrice] = useState('');

  useEffect(() => {
    async function loadEnrollment() {
      const { data } = await api.get('/enrollments/me');
      setEnrollment(data);
      setPlanName(data?.plan?.name || 'Sem plano');
      setPlanPrice(valueFormatter(data?.plan?.value || 0));
    }

    loadEnrollment();
  }, []);

  function handleActionNotice(actionName) {
    toast.info(
      `${actionName} estará disponível em breve. Para alterações imediatas, procure a recepção.`,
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
          <h3 className="plan">{planName || 'Carregando...'}</h3>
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
