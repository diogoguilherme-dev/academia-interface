import { faDumbbell } from '@fortawesome/free-solid-svg-icons';
import { LogoContainer, DumbbellIcon } from './styles';

export function Logo() {
  return (
    <LogoContainer>
      <DumbbellIcon icon={faDumbbell} />
      <h1>
        FORCE <span>GYM</span>
      </h1>
    </LogoContainer>
  );
}
