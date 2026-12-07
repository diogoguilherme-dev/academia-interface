import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import styled from 'styled-components';

export const Container = styled.div`
  margin-top: 40px;
`;

export const WrapperContainerPlan = styled.div`
  display: grid;
  grid-template-columns: 450px 450px 450px;
  justify-content: center;
  align-items: center;
  width: 100%;
  margin-top: 40px;
`;

export const ContainerPlan = styled.div`
  width: 410px;
  height: 185px;
  background-color: var(--background-cards-color);
  border: 2px solid var(--border-cards-color);
  border-radius: 20px;
  padding: 15px;
  display: flex;
  align-items: center;
  margin-top: 20px;
`;

export const ContentContainer = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  width: 100%;
  height: 100%;

  p {
    font-size: var(--paragraph-h3-style-font-size);
    font-weight: (--paragraph-h3-style-font-weigth);
    color: var(--tertiary-text-color);
  }
`;
export const ContainerAlignButtons = styled.div`
  width: 100%;
  display: flex;
  justify-content: space-between;
  align-items: center;
`;

export const ContainerActions = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
`;

export const ActionButton = styled.button`
  background: transparent;
  border: none;
  border-radius: 6px;
  width: 50px;
  height: 32px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #a1a1aa;
  cursor: pointer;
  transition: all 0.2s ease;

  svg {
    font-size: 14px;
  }

  &.edit:hover {
    background-color: rgba(200, 245, 30, 0.1);

    &:hover {
      path {
        color: #c8f51e;
      }
    }
  }

  &.delete:hover {
    background-color: rgba(239, 68, 68, 0.1);

    path {
      color: var(--alert-color);
    }
  }
`;

export const PenToSquareIcon = styled(FontAwesomeIcon)`
  path {
    color: var(--tertiary-text-color);
  }
`;

export const TrashCanIcon = styled(FontAwesomeIcon)`
  path {
    color: var(--tertiary-text-color);
  }
`;

export const Value = styled.h2`
  font-size: var(--title-h1-style-font-size);
  font-weight: var(--title-h1-style-font-weigth);
  color: var(--secondary-color);
`;
