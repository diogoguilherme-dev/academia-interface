import styled from 'styled-components';

export const Card = styled.div`
  width: 100%;
  height: 120px;
  border-radius: 15px;
  padding: 15px;
  background-color: #18181b;
  border: 2px solid #27272a;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;

  &&::placeholder {
    font-size: 16px;
    color: #71717a;
  }
`;
