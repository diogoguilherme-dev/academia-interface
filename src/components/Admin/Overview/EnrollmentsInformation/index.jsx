import { useEffect, useState } from 'react';
import { api } from '../../../../services/api';
import { valueFormatter } from '../../../../utils/valueFormatter';
import { porcentCalc } from '../../../../utils/porcentCalc';
import { Container, StatCard } from './styles';

export function EnrollmentsInformation() {
  const [activeEnrollments, setActiveEnrollments] = useState(0);
  const [inactiveEnrollments, setInactiveEnrollments] = useState(0);
  const [totalValueEnrollments, setTotalValueEnrollments] = useState(0);
  const [totalGrowth, setTotalGrowth] = useState(0);

  useEffect(() => {
    const loadDashboard = async () => {
      const { data } = await api.get('/dashboard');
      setActiveEnrollments(data?.activeStudents?.total ?? 0);
      setInactiveEnrollments(data?.expired?.total ?? 0);
      setTotalValueEnrollments(data?.revenue?.total ?? 0);
      setTotalGrowth(data?.revenue?.growth ?? 0);
    };

    loadDashboard();
  }, []);

  return (
    <Container>
      <StatCard>
        <h2>Alunos Ativos</h2>
        <p className="stat-value">{activeEnrollments}</p>
        <p className="stat-subtitle">
          <span>{porcentCalc(totalGrowth)}</span> este mês
        </p>
      </StatCard>

      <StatCard>
        <h2>Faturamento Mensal</h2>
        <p className="stat-value">{valueFormatter(totalValueEnrollments)}</p>
        <p className="stat-subtitle">estimado</p>
      </StatCard>

      <StatCard>
        <h2>Matrículas Vencidas</h2>
        <p className="stat-value">{inactiveEnrollments}</p>
        <p className="stat-subtitle">aguardando renovação</p>
      </StatCard>
    </Container>
  );
}
