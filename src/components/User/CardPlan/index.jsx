import { valueFormatter } from '../../../utils/valueFormatter';
import {
  Card,
  PlanHeader,
  PlanTitle,
  PlanPrice,
  PlanDescription,
} from './styles';

export function CardPlan({ title, description, value, selected = false }) {
  return (
    <Card $selected={selected}>
      <PlanHeader>
        <PlanTitle>{title}</PlanTitle>
        <PlanPrice>{valueFormatter(value)}</PlanPrice>
      </PlanHeader>
      {description && <PlanDescription>{description}</PlanDescription>}
    </Card>
  );
}
