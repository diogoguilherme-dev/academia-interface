import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { Link } from 'react-router-dom';
import styled, { css } from 'styled-components';
import { device } from '../../../styles/breakpoints';

export const MobileTopBar = styled.div`
  display: none;

  @media ${device.laptop} {
    display: flex;
    align-items: center;
    justify-content: space-between;
    width: 100%;
    min-height: 70px;
    padding: 0 20px;
    background-color: var(--background-cards-color);
    border-bottom: 2px solid var(--border-cards-color);
    position: sticky;
    top: 0;
    z-index: 25;
  }
`;

export const HamburgerButton = styled.button`
  width: 44px;
  height: 44px;
  border-radius: 12px;
  background-color: var(--background-color);
  border: 2px solid var(--border-cards-color);
  display: inline-flex;
  align-items: center;
  justify-content: center;
`;

export const MenuIcon = styled(FontAwesomeIcon)`
  font-size: 1.25rem;
  color: var(--primary-text-color);
`;

export const Backdrop = styled.div`
  display: none;

  @media ${device.laptop} {
    display: block;
    position: fixed;
    inset: 0;
    background-color: var(--overlay-backdrop-color);
    z-index: 29;
  }
`;

export const SidebarContainer = styled.aside`
  width: 280px;
  flex-shrink: 0;
  min-height: 100vh;
  background-color: var(--background-cards-color);
  border-right: 2px solid var(--border-cards-color);
  position: sticky;
  top: 0;
  height: 100vh;

  @media ${device.laptop} {
    position: fixed;
    top: 0;
    left: 0;
    height: 100dvh;
    z-index: 30;
    transform: ${({ $mobileOpen }) =>
      $mobileOpen ? 'translateX(0)' : 'translateX(-100%)'};
    transition: transform 0.25s ease;
  }
`;

export const SidebarContent = styled.div`
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  padding: 28px 20px;
  overflow-y: auto;
`;

export const TopSection = styled.div`
  display: flex;
  flex-direction: column;
  gap: 32px;
`;

export const NavMenu = styled.nav`
  width: 100%;
  display: flex;
  flex-direction: column;
  gap: 10px;
`;

const menuItemStyles = css`
  width: 100%;
  padding: 12px 14px;
  border-radius: 12px;
  font-size: 1.05rem;
  font-weight: 700;
  text-align: left;
  transition: all 0.2s ease;
  color: ${({ $active }) =>
    $active ? 'var(--secondary-color)' : 'var(--primary-text-color)'};
  background-color: ${({ $active }) =>
    $active ? 'var(--rgba-secondary-color)' : 'transparent'};
  border: 1px solid
    ${({ $active }) =>
      $active ? 'var(--rgba-secondary-border)' : 'transparent'};

  &:hover {
    color: var(--secondary-color);
    background-color: var(--rgba-secondary-color);
  }
`;

export const LinkNavMenu = styled(Link)`
  ${menuItemStyles}
`;

export const NoticeMenuButton = styled.button`
  ${menuItemStyles}
  border: 1px solid transparent;
`;

export const BottomSection = styled.div`
  display: flex;
  flex-direction: column;
  gap: 14px;
  padding-top: 16px;
  border-top: 1px solid var(--border-cards-color);
`;

export const ProfileInformation = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;

  img {
    width: 42px;
    height: 42px;
    border-radius: 50%;
    object-fit: cover;
    flex-shrink: 0;
  }

  p {
    font-weight: 700;
    font-size: 0.95rem;
    line-height: 1.3;
    word-break: break-word;
  }
`;

export const LogoutAdminButton = styled.button`
  width: 100%;
  height: 42px;
  border-radius: 12px;
  background-color: var(--background-color);
  border: 2px solid var(--border-cards-color);
  font-size: 0.95rem;
  font-weight: 700;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  transition: all 0.2s ease;

  &:hover {
    border-color: var(--inactive-point-color);
    background-color: var(--inactive-buttons-background-color);
  }
`;

export const LogoutIcon = styled(FontAwesomeIcon)`
  font-size: 0.95rem;
`;
