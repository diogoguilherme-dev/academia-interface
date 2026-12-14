import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import styled from 'styled-components';
import { device } from '../../styles/breakpoints';

export const LogoContainer = styled.div`
  display: inline-flex;
  align-items: center;
  gap: 10px;
  user-select: none;
`;

export const DumbbellIcon = styled(FontAwesomeIcon)`
  font-size: 2.25rem;
  color: var(--secondary-color);

  @media ${device.tablet} {
    font-size: 1.85rem;
  }
`;

export const BrandText = styled.span`
  font-size: 1.75rem;
  font-weight: 800;
  letter-spacing: 0.5px;
  color: var(--primary-text-color);
  white-space: nowrap;

  span {
    color: var(--secondary-color);
  }

  @media ${device.tablet} {
    font-size: 1.45rem;
  }
`;
