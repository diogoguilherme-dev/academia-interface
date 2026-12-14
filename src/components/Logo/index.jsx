import { faDumbbell } from '@fortawesome/free-solid-svg-icons';
import { LogoContainer, DumbbellIcon, BrandText } from './styles';

export function Logo() {
  return (
    <LogoContainer>
      <DumbbellIcon icon={faDumbbell} aria-hidden="true" />
      <BrandText>
        FORGE <span>GYM</span>
      </BrandText>
    </LogoContainer>
  );
}
