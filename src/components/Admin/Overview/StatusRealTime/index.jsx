import { useEffect, useState } from 'react';
import {
  faCircle,
  faCircleChevronDown,
} from '@fortawesome/free-solid-svg-icons';
import { toast } from 'react-toastify';
import { api } from '../../../../services/api';
import {
  Container,
  ContentContainer,
  LeftContainer,
  MiddleContainer,
  ContainerButtons,
  AlertStatusContainer,
  ButtonStatus,
  PointIcon,
  Preview,
  RightContainer,
  ContainerAlert,
  ChevronIcon,
} from './styles';

const statusOptions = [
  { key: 'vazia', label: 'Vazia', color: 'green' },
  { key: 'moderada', label: 'Moderada', color: 'yellow' },
  { key: 'cheia', label: 'Cheia', color: 'red' },
];

export function StatusRealTime({ onOpenModal }) {
  const [status, setStatus] = useState('');

  useEffect(() => {
    const loadStatus = async () => {
      try {
        const { data } = await api.get('/gym_status');
        setStatus(data.status);
      } catch (err) {
        console.error('Erro ao carregar status', err);
      }
    };

    loadStatus();
  }, []);

  const handleUpdateStatus = async (novoStatus) => {
    try {
      const { data } = await api.put('/gym_status', { status: novoStatus });
      setStatus(data.status);
      toast.success(`Status atualizado para: Academia ${data.status}`);
    } catch {
      toast.error('Não foi possível atualizar o status.');
    }
  };

  return (
    <Container>
      <ContentContainer>
        <LeftContainer>
          <h2 className="section-title">Status em Tempo Real</h2>
          <p className="section-description">
            Informe aos usuários como está o movimento na academia
          </p>
        </LeftContainer>

        <MiddleContainer>
          <h3 className="middle-title">
            Como está o movimento na academia agora?
          </h3>

          <ContainerButtons>
            {statusOptions.map((option) => {
              const isSelected = status === option.key;

              return (
                <AlertStatusContainer key={option.key}>
                  <ButtonStatus
                    type="button"
                    aria-pressed={isSelected}
                    $color={option.color}
                    $status={status}
                    onClick={() => handleUpdateStatus(option.key)}
                  >
                    <PointIcon
                      icon={faCircle}
                      $color={option.color}
                      aria-hidden="true"
                    />
                    {option.label}
                  </ButtonStatus>

                  {isSelected && (
                    <Preview>
                      <p>
                        O público verá como: <br />
                        <span>Academia {status}</span>
                      </p>
                    </Preview>
                  )}
                </AlertStatusContainer>
              );
            })}
          </ContainerButtons>
        </MiddleContainer>

        <RightContainer>
          <h3 className="right-title">Horário Especial</h3>
          <ContainerAlert>
            <p className="paragraph-alert">
              Feriados, evento inesperado ou mudanças rápidas
            </p>
            <button
              type="button"
              className="alert-button"
              aria-label="Configurar horário especial"
              onClick={onOpenModal}
            >
              <ChevronIcon icon={faCircleChevronDown} />
            </button>
          </ContainerAlert>
        </RightContainer>
      </ContentContainer>
    </Container>
  );
}
