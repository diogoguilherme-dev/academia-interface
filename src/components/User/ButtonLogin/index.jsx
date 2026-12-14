import { LoginButton } from './styles';

export const ButtonLogin = ({ children, type = 'button', ...props }) => {
  return (
    <LoginButton type={type} {...props}>
      {children}
    </LoginButton>
  );
};
