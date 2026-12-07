import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import styled from 'styled-components';

export const LogoContainer = styled.div`
  width: 240px;
  display: flex;
  align-items: center;
  justify-content: space-between;

  h1 {
    font-size: 1.9rem;

    span {
      color: #ccff00;
    }
  }
`;

export const DumbbellIcon = styled(FontAwesomeIcon)`
  font-size: 45px;

  path {
    fill: #ccff00;
  }
`;
