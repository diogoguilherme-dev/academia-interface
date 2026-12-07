import { Alert, ContentNoticesContainer, NoticesContainer } from './styles';

export function Notices() {
  return (
    <NoticesContainer>
      <ContentNoticesContainer>
        <h2 className="notices-title">📢 Mural de Avisos</h2>

        <Alert>
          <p className="content-notice">Feriado nesta Quinta-feira</p>
          <p className='paragraph-content-notice'>
            Informamos que nossa unidade funcionará em horário reduzido, das
            08:00h às 14:00h.
          </p>
        </Alert>
        <Alert>
          <p className="content-notice">Novos equipamentos na área livre!</p>
          <p className='paragraph-content-notice'>
            Chegaram novos halteres de 30kg a 50kg. Peça auxilio aos professores
            para ajustar sua carga.
          </p>
        </Alert>
      </ContentNoticesContainer>
    </NoticesContainer>
  );
}
