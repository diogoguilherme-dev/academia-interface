import styled from 'styled-components';

export const LoginButton = styled.button`
  width: 100%;
  height: 55px;
  border-radius: 30px;
  background-color: #ccff00;
  border: none;

  color: #000;
  font-size: 16px;
  font-weight: 700;

  &&:hover {
    background-color: #9bbe0c;
    border: 3px solid #495a06;
  }

  &&:active {
    background-color: #bfe919;
  }
`;
