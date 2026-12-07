import { formatDistanceToNow } from 'date-fns';
import { ptBR } from 'date-fns/locale';

export function TimeToNow(updated_at) {
  const elapsedTime = formatDistanceToNow(new Date(updated_at), {
    addSuffix: true,
    locale: ptBR,
  });

  return elapsedTime;
}
