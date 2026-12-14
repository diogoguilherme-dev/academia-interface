import { NoticesContainer, NoticesList, NoticeItem } from './styles';

export function Notices() {
  return (
    <NoticesContainer id="avisos" aria-labelledby="notices-section-title">
      <h2 id="notices-section-title" className="notices-title">
        <span aria-hidden="true">📢</span> Mural de Avisos
      </h2>

      <NoticesList>
        <NoticeItem>
          <h3>Feriado nesta Quinta-feira</h3>
          <p>
            Informamos que nossa unidade funcionará em horário reduzido, das
            08:00h às 14:00h.
          </p>
        </NoticeItem>

        <NoticeItem>
          <h3>Novos equipamentos na área livre!</h3>
          <p>
            Chegaram novos halteres de 30kg a 50kg. Peça auxílio aos professores
            para ajustar sua carga.
          </p>
        </NoticeItem>
      </NoticesList>
    </NoticesContainer>
  );
}
