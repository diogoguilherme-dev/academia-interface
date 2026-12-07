import {
  faCircle,
  faCircleChevronDown,
} from '@fortawesome/free-solid-svg-icons';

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
  EventAlert,
  ChevronIcon,
} from './styles';
import { useEffect, useState } from 'react';
import { api } from '../../../../services/api';

export function StatusRealTime({ onOpenModal }) {
  const [status, setStatus] = useState();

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
    } catch (err) {
      console.error('Erro ao atualizar status', err);
    }
  };

  return (
    <Container>
      <ContentContainer>
        <LeftContainer>
          <h3 className="title">Status em Tempo Real</h3>
          <p className="paragraph">
            Informe aos usuários como está o movimento na academia
          </p>
        </LeftContainer>
        <MiddleContainer>
          <h3 className="Title">Como está o movimento na academia agora?</h3>
          <ContainerButtons>
            <AlertStatusContainer>
              <ButtonStatus
                className="midleContainer-buttons"
                id="empty-button"
                $color={'green'}
                $status={status}
                onClick={() => handleUpdateStatus('vazia')}
              >
                <PointIcon icon={faCircle} $color={'green'} $status={status} />
                Vazia
              </ButtonStatus>
              {status === 'vazia' && (
                <Preview>
                  <p
                    className="paragraph paragraph-preview"
                    id="paragragh-preview"
                  >
                    O público verá como: <br />
                    <span>
                      Academia <br />
                      {status}{' '}
                    </span>
                  </p>
                </Preview>
              )}
            </AlertStatusContainer>
            <AlertStatusContainer>
              <ButtonStatus
                className="midleContainer-buttons"
                id="moderate-button"
                $color={'yellow'}
                $status={status}
                onClick={() => handleUpdateStatus('moderada')}
              >
                <PointIcon icon={faCircle} $color={'yellow'} $status={status} />
                Moderada
              </ButtonStatus>
              {status === 'moderada' && (
                <Preview>
                  <p
                    className="paragraph paragraph-preview"
                    id="paragragh-preview"
                  >
                    O público verá como: <br />
                    <span>
                      Academia <br />
                      {status}{' '}
                    </span>
                  </p>
                </Preview>
              )}
            </AlertStatusContainer>
            <AlertStatusContainer>
              <ButtonStatus
                className="midleContainer-buttons"
                id="full-button"
                $color={'red'}
                $status={status}
                onClick={() => handleUpdateStatus('cheia')}
              >
                <PointIcon icon={faCircle} $color={'red'} $status={status} />
                Cheia
              </ButtonStatus>
              {status === 'cheia' && (
                <Preview>
                  <p
                    className="paragraph paragraph-preview"
                    id="paragragh-preview"
                  >
                    O público verá como: <br />
                    <span>
                      Academia <br />
                      {status}{' '}
                    </span>
                  </p>
                </Preview>
              )}
            </AlertStatusContainer>
          </ContainerButtons>
        </MiddleContainer>
        <RightContainer>
          <h3 className="Title">Horário Especial</h3>
          <ContainerAlert>
            <EventAlert>
              <p className="paragraph paragraph-alert">
                Feriados, Evento inesperado ou Mudanças rápidas
              </p>
            </EventAlert>
            <button className="alert-button" onClick={onOpenModal}>
              <ChevronIcon icon={faCircleChevronDown} />
            </button>
          </ContainerAlert>
        </RightContainer>
      </ContentContainer>
    </Container>
  );
}
