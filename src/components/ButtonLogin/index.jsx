import { LoginButton } from './styles';

export const ButtonLogin = ({ children, type }) => {
  return <LoginButton type={type}>{children}</LoginButton>;
};
