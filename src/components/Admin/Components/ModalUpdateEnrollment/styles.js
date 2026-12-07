import styled from 'styled-components';

export const Container = styled.main`
  display: flex;
  flex-direction: column;
  justify-content: center;
  width: 500px;
  height: 700px;
  background-color: var(--background-color);
  border: 2px solid var(--border-cards-color);
  border-radius: 15px;
  padding: 22px;

  h3 {
    font-size: var(--title-h3-style-font-size);
    font-weight: var(--title-h3-style-font-weigth);
  }

  p {
    font-size: var(--paragraph-sm-style-font-size);
    font-weight: var(--paragraph-sm-style-font-weigth);
    color: var(--primary-text-color);
  }
`;

export const Title = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;

  button {
    width: 34px;
    color: var(--tertiary-text-color);
    font-weight: 400;
    font-size: 22px;
    border: none;
    background-color: transparent;
  }
`;

export const ContainerInput = styled.div`
  margin-top: 30px;
`;

export const ContainerPlans = styled.div`
  margin-top: 20px;
  height: 250px;
`;

export const ContentContainerInputs = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  height: 45px;
  position: relative;
  margin-top: 10px;
`;

export const Inputs = styled.input`
  width: 100%;
  height: 100%;
  padding: 10px;
  background-color: var(--background-cards-color);
  border: 2px solid var(--border-cards-color);
  border-radius: 10px;

  &::placeholder {
    color: var(--primary-text-color);
    font-size: var(--paragraph-h3-style-font-size);
  }
`;

export const PlansGrid = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
  max-height: 270px;
  overflow-y: auto;
  padding-right: 4px;
  margin-top: 10px;
`;

export const PlanInfo = styled.div`
  display: flex;
  flex-direction: column;
  gap: 4px;

  small {
    color: #a1a1aa;
    font-size: 12px;
  }
`;

export const CardPlanHeader = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;

  strong {
    font-size: 14px;
    text-transform: capitalize;
  }
`;

export const PlanOptionCard = styled.button`
  width: 100%;
  height: 90px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 12px 14px;
  border-radius: 8px;
  background-color: ${({ $isSelected }) =>
    $isSelected ? 'var(--rgba-secondary-color)' : 'var(--background-color)'};
  border: 1px solid
    ${({ $isSelected }) => ($isSelected ? 'var(--secondary-color)' : 'var(--border-cards-color)')};
  color: #ffffff;
  text-align: left;
  cursor: pointer;
  transition: all 0.2s;

  &:hover {
    border-color: ${({ $isSelected }) => ($isSelected ? 'var(--rgba-hoover-color)' : '#3f3f46')};
  }

  .badge {
    padding: 2px 8px;
    border-radius: 999px;
    font-size: 11px;
    font-weight: 600;

    &.current {
      background-color: #27272a;
      color: #a1a1aa;
    }

    &.upgrade {
      background-color: var(--upgrade-plan-background-color);
      color: var(--upgrade-plan-text-color);
    }

    &.downgrade {
      background-color: var(--downgrade-plan-background-color);
      color: var(--downgrade-plan-text-color);
    }
  }

  .plan-price {
    font-size: 14px;
    font-weight: 700;
    color: ${({ $isSelected }) => ($isSelected ? '#a3e635' : '#e4e4e7')};
  }
`;

export const PlanChangeNotice = styled.div`
  margin-top: 8px;
  padding: 10px 12px;
  border-radius: 8px;
  background-color: rgba(163, 230, 53, 0.08);
  border: 1px solid rgba(163, 230, 53, 0.25);
  color: #d4d4d8;
  font-size: 12px;
  line-height: 1.4;

  strong {
    color: #a3e635;
  }
`;

export const ContainerSaveButton = styled.div`
  width: 100%;
  height: 60px;
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: 10px;

  button {
    width: 115px;
    height: 35px;
    border: none;
    border-radius: 10px;
    font-size: var(--paragraph-sm-style-font-size);
    font-weight: var(--title-h3-style-font-weigth);
  }

  .save-button {
    background-color: var(--secondary-color);
    color: var(--secondary-text-color);

    &:hover {
      background-color: var(--hover-active-button-background-color);
      border: var(--hover-active-button-border);
    }

    &:active {
      background-color: var(--active-buttons-background-color);
    }
  }

  .cancel-button {
    background-color: transparent;
    color: var(--tertiary-text-color);
  }
`;
