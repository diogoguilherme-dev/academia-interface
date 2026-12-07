import { faCircle } from '@fortawesome/free-solid-svg-icons';
import { faCreditCard } from '@fortawesome/free-solid-svg-icons';

import {
  ContentEnrollmentsContainer,
  EnrollmentsContainer,
  EnrollmentValues,
  EnrollmentsButtons,
  StatusEnrollment,
  PointIcon,
  ContainerStatusEnrollment,
  TitleContainer,
  CreditCardIcon,
} from './styles';
import { useEffect, useState } from 'react';
import { api } from '../../services/api';
import { valueFormatter } from '../../utils/valueFormatter';
import { endDateFormatter } from '../../utils/endDateFormatter';

export function Enrollments() {
  const [enrollment, setEnrollment] = useState();
  const [planName, setPlanName] = useState();
  const [planPrice, setPlanPrice] = useState();

  useEffect(() => {
    async function loadEnrollment() {
      const { data } = await api.get('/enrollments/me');

      setEnrollment(data);
      setPlanName(data.plan.name);

      const planPriceFormated = valueFormatter(data.plan.value);
      setPlanPrice(planPriceFormated);
    }

    loadEnrollment();
  }, []);

  return (
    <EnrollmentsContainer>
      <ContentEnrollmentsContainer>
        <TitleContainer>
          <CreditCardIcon icon={faCreditCard} />
          <h2 className="name"> Sua matrícula</h2>
        </TitleContainer>
        <ContainerStatusEnrollment>
          <h2 className="plan">{planName}</h2>
          <StatusEnrollment $active={enrollment?.active}>
            <PointIcon $active={enrollment?.active} icon={faCircle} />
            <p className="Paragraph-status-enrollment">
              {enrollment?.active ? 'ativo' : 'inativo'}
            </p>
          </StatusEnrollment>
        </ContainerStatusEnrollment>

        <EnrollmentValues>
          <p>
            {enrollment?.active
              ? 'Próximo Vencimento: '
              : 'Plano invalido desde:'}
            <span>{endDateFormatter(enrollment?.end_date)}</span>
          </p>
          <p>
            Valor:<span>{planPrice}</span>
          </p>
        </EnrollmentValues>

        <EnrollmentsButtons>
          <button className="enrollment-Button-1">Pagar Fatura</button>
          <button className="enrollment-Button-2">Fazer Upgrade</button>
        </EnrollmentsButtons>
      </ContentEnrollmentsContainer>
    </EnrollmentsContainer>
  );
}
