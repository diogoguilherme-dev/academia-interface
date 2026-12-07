import { valueFormatter } from '../../utils/valueFormatter';
import { Card } from './styles';

export function CardPlan({ title, description, value }) {
  return (
    <Card>
      <h1>{title}</h1>
      <h4>{description}</h4>
      <h4>{valueFormatter(value)}</h4>
    </Card>
  );
}
