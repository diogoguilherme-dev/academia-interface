import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import styled from 'styled-components';
import { device } from '../../../../styles/breakpoints';

export const Container = styled.div`
  display: flex;
  flex-direction: column;
  gap: 20px;

  > h2 {
    font-size: var(--title-h3-style-font-size);
    font-weight: var(--title-h3-style-font-weight);
  }
`;

export const EmptyMessage = styled.p`
  font-size: 0.95rem;
  color: var(--tertiary-text-color);
`;

export const WrapperContainerPlan = styled.div`
  width: 100%;
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: 20px;

  @media ${device.mobile} {
    grid-template-columns: 1fr;
  }
`;

export const PlanCardItem = styled.article`
  width: 100%;
  min-height: 185px;
  background-color: var(--background-cards-color);
  border: 2px solid var(--border-cards-color);
  border-radius: 18px;
  padding: 20px;
  display: flex;
  transition: border-color 0.2s ease;

  &:hover {
    border-color: var(--border-hover-unselected-color);
  }
`;

export const ContentContainer = styled.div`
  width: 100%;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 12px;

  p {
    font-size: 0.95rem;
    line-height: 1.4;
    color: var(--tertiary-text-color);
  }
`;

export const ContainerAlignButtons = styled.div`
  width: 100%;
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 10px;

  h3 {
    font-size: 1.15rem;
    font-weight: 700;
    text-transform: capitalize;
  }
`;

export const ContainerActions = styled.div`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  flex-shrink: 0;
`;

export const ActionButton = styled.button`
  background: transparent;
  border: none;
  border-radius: 8px;
  width: 36px;
  height: 34px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  color: var(--tertiary-text-color);
  transition: all 0.2s ease;

  svg {
    font-size: 0.95rem;
  }

  &.edit:hover {
    background-color: var(--rgba-secondary-color);
    color: var(--secondary-color);
  }

  &.delete:hover {
    background-color: var(--inactive-buttons-background-color);
    color: var(--alert-color);
  }
`;

export const PenToSquareIcon = styled(FontAwesomeIcon)``;

export const TrashCanIcon = styled(FontAwesomeIcon)``;

export const Value = styled.p`
  font-size: var(--title-h1-style-font-size) !important;
  font-weight: var(--title-h1-style-font-weight);
  color: var(--secondary-color) !important;
`;
