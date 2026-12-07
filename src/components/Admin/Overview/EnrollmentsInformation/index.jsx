import { useEffect, useState } from 'react';
import { api } from '../../../../services/api';
import {
  Container,
  ContainerActiveStudents,
  ContainerExpiredRegistrations,
  ContainerMonthlyRevenue,
} from './styles';
import { valueFormatter } from '../../../../utils/valueFormatter';
import { porcentCalc } from '../../../../utils/porcentCalc';

export function EnrollmentsInformation() {
  const [activeEnrollments, setActiveEnrollments] = useState();
  const [inactiveEnrollments, setInactiveEnrollments] = useState();
  const [totalValueEnrollments, setTotalValueEnrollments] = useState();
  const [totalGrowth, setTotalGrowth] = useState();

  useEffect(() => {
    const loadDashboard = async () => {
      const { data } = await api.get('/dashboard');

      const activeStudents = data.activeStudents.total;
      setActiveEnrollments(activeStudents);

      const inactiveStudents = data.expired.total;
      setInactiveEnrollments(inactiveStudents);

      const totalValue = data.revenue.total;
      setTotalValueEnrollments(totalValue);

      const totalGrowthValue = data.revenue.growth;
      setTotalGrowth(totalGrowthValue);
    };

    loadDashboard();
  }, []);

  return (
    <Container>
      <ContainerActiveStudents className="Cards-up-Container">
        <h3 className="title-up-container">Alunos Ativos</h3>
        <p className="paragraph-up-container">{activeEnrollments}</p>
        <p className="down-paragraph-up-container">
          <span>{porcentCalc(totalGrowth)}</span> este mês
        </p>
      </ContainerActiveStudents>
      <ContainerMonthlyRevenue className="Cards-up-Container">
        <h3 className="title-up-container">Faturamento Mensal</h3>
        <p className="paragraph-up-container">
          {valueFormatter(totalValueEnrollments)}
        </p>
        <p className="down-paragraph-up-container">estimado</p>
      </ContainerMonthlyRevenue>
      <ContainerExpiredRegistrations className="Cards-up-Container">
        <h3 className="title-up-container">Matrículas Vencidas</h3>
        <p className="paragraph-up-container">{inactiveEnrollments}</p>
      </ContainerExpiredRegistrations>
    </Container>
  );
}
