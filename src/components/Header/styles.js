import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { Link } from 'react-router-dom';
import styled, { css } from 'styled-components';
import { device } from '../../styles/breakpoints';

export const HeaderContainer = styled.header`
  width: 100%;
  background-color: var(--background-color);
  border-bottom: 2px solid var(--border-cards-color);
  position: sticky;
  top: 0;
  z-index: 20;
`;

export const HeaderContent = styled.div`
  max-width: 1280px;
  width: 100%;
  min-height: 80px;
  margin: 0 auto;
  padding: 0 32px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 24px;

  @media ${device.tablet} {
    min-height: 70px;
    padding: 0 20px;
  }
`;

export const BrandLink = styled(Link)`
  display: inline-flex;
  align-items: center;
  flex-shrink: 0;
`;

export const NavMenu = styled.nav`
  display: flex;
  align-items: center;
  gap: 32px;

  @media ${device.laptop} {
    display: none;
  }
`;

const navLinkStyles = css`
  font-size: 1rem;
  font-weight: 700;
  color: var(--primary-text-color);
  transition: color 0.2s ease;
  white-space: nowrap;

  &:hover {
    color: var(--secondary-color);
  }
`;

export const NavRouteLink = styled(Link)`
  ${navLinkStyles}
`;

export const NavAnchorLink = styled.a`
  ${navLinkStyles}
`;

export const AdminNavLink = styled(Link)`
  ${navLinkStyles}
  color: var(--secondary-color);

  &:hover {
    color: var(--rgba-hover-color);
  }
`;

export const ActionsContainer = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;

  @media ${device.laptop} {
    display: none;
  }
`;

export const IconButton = styled.button`
  width: 44px;
  height: 44px;
  border-radius: 12px;
  background-color: var(--background-cards-color);
  border: 2px solid var(--border-cards-color);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  transition:
    border-color 0.2s ease,
    color 0.2s ease;

  &:hover {
    border-color: var(--border-hover-unselected-color);
    color: var(--secondary-color);
  }
`;

export const BellIcon = styled(FontAwesomeIcon)`
  font-size: 1.2rem;
`;

export const ActionButton = styled.button`
  height: 44px;
  padding: 0 18px;
  background-color: var(--background-cards-color);
  border: 2px solid var(--border-cards-color);
  border-radius: 12px;
  font-size: 0.95rem;
  font-weight: 700;
  white-space: nowrap;
  transition:
    border-color 0.2s ease,
    background-color 0.2s ease;

  &:hover {
    border-color: var(--border-hover-unselected-color);
    background-color: var(--deactivated-buttons-hover-color);
  }
`;

export const ProfileBadge = styled.div`
  height: 44px;
  padding: 0 14px;
  background-color: var(--background-cards-color);
  border: 2px solid var(--border-cards-color);
  border-radius: 12px;
  display: inline-flex;
  align-items: center;
  gap: 10px;

  img {
    width: 30px;
    height: 30px;
    border-radius: 50%;
    object-fit: cover;
  }

  span {
    font-weight: 700;
    font-size: 0.95rem;
    max-width: 140px;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }
`;

export const LogoutButton = styled.button`
  height: 44px;
  padding: 0 18px;
  background-color: var(--background-cards-color);
  border: 2px solid var(--border-cards-color);
  border-radius: 12px;
  font-size: 0.95rem;
  font-weight: 700;
  transition: all 0.2s ease;

  &:hover {
    border-color: var(--inactive-point-color);
    background-color: var(--inactive-buttons-background-color);
  }
`;

export const MobileMenuButton = styled.button`
  display: none;
  width: 44px;
  height: 44px;
  border-radius: 12px;
  background-color: var(--background-cards-color);
  border: 2px solid var(--border-cards-color);
  align-items: center;
  justify-content: center;

  @media ${device.laptop} {
    display: inline-flex;
  }
`;

export const MenuIcon = styled(FontAwesomeIcon)`
  font-size: 1.25rem;
  color: var(--primary-text-color);
`;

export const MobileDrawer = styled.div`
  display: none;

  @media ${device.laptop} {
    display: flex;
    flex-direction: column;
    gap: 20px;
    padding: 20px;
    background-color: var(--background-cards-color);
    border-top: 1px solid var(--border-cards-color);
    border-bottom: 2px solid var(--border-cards-color);
  }
`;

export const MobileProfileRow = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
  padding-bottom: 14px;
  border-bottom: 1px solid var(--border-cards-color);

  img {
    width: 38px;
    height: 38px;
    border-radius: 50%;
    object-fit: cover;
  }

  span {
    font-weight: 700;
    font-size: 1rem;
  }
`;

export const MobileNavList = styled.nav`
  display: flex;
  flex-direction: column;
  gap: 14px;
`;

export const MobileActionsList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 10px;
  padding-top: 14px;
  border-top: 1px solid var(--border-cards-color);

  button {
    width: 100%;
  }
`;
