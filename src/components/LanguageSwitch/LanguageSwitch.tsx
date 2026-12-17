import * as S from './styles';
import { useLanguage } from '../../contexts/LanguageContext';
import { IconGlobe } from '../Extras/icons';

const LanguageSwitch = () => {
  const { language, setLanguage } = useLanguage();

  return (
    <S.LanguageSwitch>
      <IconGlobe style={{ opacity: 0.6, margin: '0 2px 0 6px' }} aria-hidden />
      <S.LanguageButton
        $active={language === 'pt'}
        onClick={() => setLanguage('pt')}
        aria-label="Português"
      >
        PT
      </S.LanguageButton>
      
      <S.LanguageButton
        $active={language === 'en'}
        onClick={() => setLanguage('en')}
        aria-label="English"
      >
        EN
      </S.LanguageButton>
    </S.LanguageSwitch>
  );
};

export default LanguageSwitch;
